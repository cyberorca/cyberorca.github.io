---
title: "Tesla Vision: the Camera-Based 3D Occupancy Network"
date: 2026-12-24 14:54:00 +07:00
tags: [ai-robotics, self-driving, computer-vision]
description: "How a camera-based 3D occupancy network turns pixels into a map of what is solid around a car, what Tesla has said about it, and what it could mean for CCTV."
image: /tesla-vision-occupancy-network/pixels-to-occupancy-grid-og.png
image_alt: "Illustration: three camera images feed a cube grid; filled cells blue, empty dashed, one moving cell amber."
image_width: 1200
image_height: 630
twitter_card: summary_large_image
toc: true
---

A camera gives a flat picture. A car has to decide what to do in three dimensions. Tesla's answer, described publicly in 2022, is an "occupancy network": a neural network that takes in camera views and outputs, for every spot in the space around the car, how likely it is to be occupied by something solid, and how that something is moving. This post walks through the chain from pixels to a driving decision, what Tesla and its engineers have said about it, where the evidence is thin, and what the same idea could mean for CCTV.

One warning first. Tesla's own pages and the social posts it uses could not be opened when this post was researched (they returned errors). The main source here is a community transcript of the Tesla AI Day 2022 video, made by machine speech-to-text, so single words may be wrong and this post paraphrases it. The occupancy talk Tesla gave at a computer-vision conference in June 2022 was available only through a person's timestamped summary, not as a transcript. Each claim says where it comes from. Where something is the author's reasoning and not a reported fact, it is labelled **Inference**.

<figure>
<img src="pixels-to-occupancy-grid-hero.svg" alt="Illustration: three camera images feed a cube grid; filled cells blue, empty dashed, one moving cell amber." width="1200" height="630" decoding="async" style="max-width:100%;height:auto">
<figcaption>Illustration: several camera images are combined into one 3D grid; each cell is filled or empty, and moving cells get an arrow. Cell layout is made up.</figcaption>
</figure>

## Key takeaways

- An occupancy network predicts, for each place in the 3D space around a vehicle, whether something solid is there and how it is moving. It does not need to know what the thing is.
- At its AI Day in September 2022 (video published 1 October 2022), Tesla described one that takes video from all eight cameras, runs about every 10 milliseconds on its cars, and outputs a 3D occupancy volume with motion. This is Tesla's own account as heard in a community transcript, not an independent test.
- Tesla said it plans to bring neural radiance field ideas into training, and that the same occupancy network runs on its Optimus robot.
- Applying the idea to CCTV is a research direction, not an established product. No source read for this post says Tesla plans CCTV products.

## From pixels to a decision: the chain

This section explains the logic in general terms, then says which parts Tesla has described.

**1. A pixel has no depth.** One photo cannot tell you whether a bright patch is a small thing nearby or a large thing far away. A vehicle that only has cameras has to get distance from somewhere else. *In general*, there are two sources: several cameras that overlap in what they see, and the change between video frames as the vehicle moves. Neural networks can also learn typical sizes and shapes from training data.

**2. Each camera view is turned into features.** A network processes each image into a compact description of edges, textures and shapes, called features. This is standard practice in computer vision and is not specific to Tesla.

**3. Every camera is fed in, with its calibration.** According to the AI Day 2022 transcript, the network takes video streams from all eight cameras as input and produces a single unified volumetric occupancy "in vector space", meaning one 3D layout rather than eight separate pictures. Before that, each camera image is rectified using that camera's calibration, which corrects for how it is mounted, and the network is given raw 12-bit camera data rather than a processed photo. A backbone network (the transcript names RegNets and BiFPN, two common image-network designs) extracts features from each image.

**4. The views are fused with attention, and time is included.** The transcript describes a set of 3D position queries, which ask "what is at this point in space?", matched against the image features in an attention module, so each spot in 3D pulls the evidence it needs from whichever cameras can see it. The resulting features are aligned over time using the vehicle's own motion (odometry), which lets the network use video context. Tesla said this lets it predict obstacles that are hidden for a moment.

**5. The output is occupancy, motion and meaning, not a list of boxes.** For every 3D location around the car, the network predicts the probability that the location is occupied. It also gives each location a semantic label such as curb, car, pedestrian or road debris, and it predicts occupancy flow, the motion at each location. Tesla said that because the model is a generalised network, it does not explicitly tell static and dynamic objects apart. A voxel is the 3D version of a pixel, a small cube of space. A fixed grid of voxels can be too coarse for planning, so Tesla said it also feeds the features into a small network that can be queried at any point in space, to get position and semantics at any resolution. The same description appears in Elluswamy's August 2022 thread, as quoted by Teslarati and Tesmanian.

**6. Why occupancy instead of boxes?** Tesla gave an example: an articulated bus is a hard case for a traditional object detector, which must decide whether to fit one box or two, while occupancy only models the space that is filled and so can follow the curve. Elluswamy's thread also says that typical approaches such as image-space segmentation of free space or pixel-wise depth have many issues. In the Q&A, a Tesla speaker said that only a little over a year earlier the car had been driving in a "2D world", and that there is a big difference between a curb and a wall when you drive. **Inference:** a box detector has to name and size an object before the car can react, so an unusual object (a fallen load, an odd vehicle) can fall through. An occupancy map only has to say "something solid is here and it is moving this way", which covers objects the system was never trained to name.

**7. The planner uses the map.** Tesla said the drivable surface, with 3D geometry and labels, helps control on hilly and curvy roads, and that the planner can use it to decide to slow down more for a hill. It also described "ghost objects", which it generates from a visibility mask, as an input to planning. **Inference:** a visibility mask marks where the cameras cannot see, so ghost objects probably stand in for things that might be hidden there. How the planner reads the occupancy output beyond this is not public in anything checked for this post.

<figure>
<img src="tesla-vision-8-cameras-hero.svg" alt="Illustration: a car with eight flat view cones fanning out around it and a small robot standing beside it." width="1200" height="630" loading="lazy" decoding="async" style="max-width:100%;height:auto">
<figcaption>Illustration: a car with eight cameras whose views fan out around it. Original artwork; cone shapes and ranges are made up.</figcaption>
</figure>

## What Tesla has said

| What | Who and when | Source type |
|---|---|---|
| Talk on occupancy networks at the CVPR 2022 Workshop on Autonomous Driving, New Orleans | Ashok Elluswamy, Tesla, 20 June 2022. The recording was posted in August 2022. | Conference schedule and video listing, read directly. The talk content could not be read. |
| Thread describing what an occupancy network is: volumetric occupancy, motion, multi-camera and video context, persistence through occlusion, and a link to neural radiance fields | Elluswamy, 21 August 2022 | Secondary: quoted by Teslarati and Tesmanian (the thread itself could not be opened) |
| Full description of the network: eight cameras in, 3D occupancy and flow out, about every 10 ms on cars with the FSD computer, not yet shown in the customer display in October 2022 | Tesla AI Day, video published 1 October 2022 | Community machine-made transcript of the video |
| Trained on large auto-labelled datasets with no human in the loop; plans to bring neural radiance field features into training; the same occupancy network runs on the Optimus robot | Tesla AI Day, same video | Same transcript |

<figure>
<img src="01-tesla-model3-front-camera-cluster-1200.jpg" alt="Photo: the front camera cluster of a Tesla Model 3, mounted behind the windshield." width="1200" height="904" loading="lazy" decoding="async" style="max-width:100%;height:auto">
<figcaption>Photo: the front camera cluster of a Tesla Model 3, by Mliu92, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>, via <a href="https://commons.wikimedia.org/wiki/File:Front_camera_cluster,_Tesla_Model_3_Highland.jpg">Wikimedia Commons</a>. Resized for this page.</figcaption>
</figure>

**Neural radiance fields (NeRF)** are a way to rebuild a 3D scene from many photos. The thread, as quoted by Teslarati, says the occupancy representation allows differentiable rendering of images, based on NeRF work. In plain terms: because the map is 3D, the network can be checked by rendering what the cameras should see from it and comparing that with the real images. At AI Day 2022, Tesla said it was looking at incorporating NeRF features into occupancy network training, and at using the network's output as the input for a NeRF. Elluswamy also said he expects NeRFs to provide foundation models for computer vision because they are grounded in geometry, and called that his personal bet.

**Auto-labelling.** Tesla said the occupancy network is trained on large auto-labelled datasets with no human in the loop. No figures are given here because the numbers in the transcript were not tied to occupancy.

**Optimus.** Also at AI Day 2022, Tesla said the occupancy network on its humanoid robot is exactly the same one used in the car. If that holds, the representation is general enough to be reused in a different body. That is a statement by Tesla, not an independent finding. For another side of robot perception, see [Robots With Skin: What Japanese Labs Have Actually Shown](/robots-with-skin-japanese-labs/).

**Camera-only.** According to a timestamped summary of the CVPR 2022 talk (about 2:43 to 3:13 into the video), Elluswamy presented the system as using cameras only, without radar, lidar or HD maps. This is the summary's wording, not a quotation, and it is not a transcript. The words radar and lidar do not occur in the AI Day 2022 transcript. A 2026 academic survey by Nebot and Berrio Perez (University of Sydney, arXiv, 17 March 2026) also says Tesla's robotaxi "relies exclusively on cameras", and reports Tesla's claim that camera-only systems trained on enough real-world data can match or exceed sensor-fusion approaches. That is a company position summarised by outside authors, not an independent test result.

**Full self-driving version 12.** The same survey says the driving software was replaced by a single neural network trained end to end on fleet data. The summary of the CVPR 2022 talk does not mention it either, which fits the dates: the talk is from 2022. Whether a visible occupancy module still exists inside that network is not established in the sources read, so the two should not be treated as the same thing.

## Limits and criticism

- Tesla said in October 2022 that the occupancy output was not yet shown in the customer-facing display, so car owners could not see it.
- Tesmanian's report of the thread says the system cannot yet avoid 100% of collisions and that difficult tasks remain.
- The survey notes, about learning from driving data in general and not Tesla alone, that models can struggle with rare or unseen situations because examples are sparse or missing.
- **Inference (general limits of cameras):** cameras see less in the dark or in glare, and estimating distance gets less precise as things get farther away. Sensors such as lidar measure distance directly, which is the usual argument for them. Neither side's claims were tested here.
- Most of what is publicly written about this system comes from Tesla-friendly outlets or from Tesla's own presentations. No independent test data, crash statistics or regulator findings were reviewed for this post, so it makes no safety claim in either direction. A company figure for crashes avoided was seen in the press and is not repeated because it could not be checked.

## Could this reach CCTV?

Everything in this section is **inference and opinion**. No source read for this post says Tesla plans a CCTV product, and none shows a commercial CCTV product that works this way.

<figure>
<img src="cctv-to-3d-map-hero.svg" alt="Illustration: three CCTV cameras on a wall, dashed lines to a 3D map seen from above, and a robot pointing at the map." width="1200" height="630" loading="lazy" decoding="async" style="max-width:100%;height:auto">
<figcaption>Illustration: the same idea applied to CCTV (an inference, not a product): several wall cameras feed one 3D map. Made-up scene.</figcaption>
</figure>

<figure>
<img src="05-cctv-three-roof-cameras-cc0-1200.jpg" alt="Photo: a group of CCTV security cameras mounted together." width="1200" height="900" loading="lazy" decoding="async" style="max-width:100%;height:auto">
<figcaption>Photo: CCTV cameras, by Fourhazzy, CC0 (public domain dedication), via <a href="https://commons.wikimedia.org/wiki/File:Closed-circuit_television_(CCTV)_cameras.jpg">Wikimedia Commons</a>. Resized for this page.</figcaption>
</figure>

**The logic.** A fixed set of cameras is, in some ways, an easier version of the car problem: the cameras do not move, and the space is one room, yard or street.

1. Calibrate each camera: where it is, which way it points, what lens it has.
2. Fuse what each camera sees into one 3D grid, as in step 3 above.
3. Predict occupied or free per cell, plus short-term motion.
4. The output is one live 3D map instead of many separate videos.

What that would give you, in principle:

- **Unknown objects count.** A dropped box or a new machine blocks a cell even if the system has no name for it, so it can be flagged as "something unrecognised is here".
- **Hand-over between cameras.** When someone leaves one camera's view, the map can still hold their place until the next camera sees that area, which reduces the need to recognise them by appearance.
- **Flow.** Motion per cell is useful for crowd direction, near-miss warnings and entry to restricted zones.

**What exists.** Academic work on camera-only occupancy prediction exists, mostly built on driving datasets. Which of those results transfer to indoor spaces or street cameras was not checked. The honest label today is "research direction", not "established product".

**What stands in the way.**

- **Calibration drifts.** Cameras get bumped, and lenses fog or get dirty.
- **Compute.** Fusing views and predicting in 3D takes far more processing than detecting motion in each camera.
- **Training data.** Tesla describes a large fleet of cars. A small CCTV operator has no such data and would depend on transfer from other data or on self-supervised methods.
- **Coverage.** Occupancy only works where camera views overlap. Blind spots stay blind.

**Privacy.** An occupancy map can be designed to store only "something is here, moving this way", with no faces. That is a design choice, not a property of the method. The same map can also follow one person across every camera, which raises the tracking risk. Rules on video surveillance and personal data differ by country, so anyone considering this should check the local rules. This is not legal advice.

**What looks realistic (opinion).** A small, fixed, well-calibrated site with overlapping cameras, such as a warehouse floor or a yard, is a more plausible first place for this than a city street. The first useful output would more likely be "is this zone occupied, and which way is it moving" than a full 3D replica.

## Sources

Read on 24 December 2026.

- CVPR 2022 Workshop on Autonomous Driving schedule (talk by Ashok Elluswamy, 20 June 2022): [cvpr2022.wad.vision](https://cvpr2022.wad.vision/). Recording title: "[CVPR'22 WAD] Keynote - Ashok Elluswamy, Tesla", on YouTube.
- Teslarati, 21 August 2022, on Elluswamy's thread: [teslarati.com](https://www.teslarati.com/tesla-autopilot-enables-car-perceive-space).
- Tesmanian, 21 August 2022, on the same thread: [tesmanian.com](https://www.tesmanian.com/blogs/tesmanian-blog/tesla-found-a-solution-to-general-obstacle-detection-with-the-use-of-occupancy-networks).
- Tesla AI Day 2022, video published 1 October 2022: [youtube.com/watch?v=ODSJsviD_SU](https://www.youtube.com/watch?v=ODSJsviD_SU). Read through a community machine-made transcript, [gist.github.com](https://gist.github.com/L0rdCha0s/de22ae0c7e7a7a70b37ac9c1262e27e1), so words may be wrong and this post paraphrases it.
- Nebot and Berrio Perez, arXiv 2603.16050, 17 March 2026: [arxiv.org/html/2603.16050](https://arxiv.org/html/2603.16050).

Tesla's own web pages and the original social posts could not be opened for this post. The photographs and the figures are credited in their captions; the diagrams are original illustrations with made-up details.
