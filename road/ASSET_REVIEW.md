# Crossing in traffic

Tuesday Labs · Unitree G1 EDU · Indian street simulation

**Outcome — the robot did not complete the crossing.** The recordings show scene assembly, movement, point clouds, falls and an apparent simulated collision. The project context identifies Gaussian splatting and reinforcement learning. The footage does not establish the renderer used in each viewport, policy training, autonomous control, sensor calibration or a successful crossing.

Extract the ZIP and open [index.html](index.html) locally. For a short portfolio sequence, start with street-reveal, then layer-toggle, front-stride, split-view, rickshaw and red-car. End with the failed crossing. These are separate trials.

## Source inventory

|Sheet prefix|Recording|Video duration|Pixels|FPS|Bytes|Samples|
|---|---|---|---|---|---:|---:|
|0|2026-08-13 21-08-34.mp4|01:36:28.667|1280 × 720|30|4,462,855,285|908|
|1|2026-08-13 22-46-33.mp4|00:11:08.833|1280 × 720|30|515,627,808|134|
|2|cds_road_cross.mp4|01:06:18.200|1280 × 720|30|3,067,071,012|638|

FFmpeg and OpenCV sampling covered every 10 seconds, every 5 seconds in the first 10 and last 30 minutes, and additional five-second intervals in the long session. The short session was sampled every five seconds throughout. Visual review used chronological overviews and one-second detail sheets. Software labels were read visually because no local OCR language data was installed. Short events between samples may be missing.

## Clip log

Source-clock intervals include the first frame and exclude the end time. Ratings assess framing, clarity and motion on a five-point scale. Both editions retain the full frame, original timing and resolution. Local masters use H.264 CRF 15 and review copies use CRF 23. The 11 review clips in this package are silent. The three LiDAR clips were recompressed for web playback at their original frame size and rate. The original export was checked for frame count and decoded end to end.

Personal title paths and exposed console areas are covered. Some stationary vehicle markings are blurred. Software labels, scene names, simulated vehicle textures and recognizable buildings remain. Source code screens, private desktop views, original media, masters and unredacted contact sheets are excluded from this review package. Review of small text was visual and cannot guarantee anonymity.

### 01 · A street takes shape

[02_GAUSSIAN_SPLATTING/street-reveal.mp4](02_GAUSSIAN_SPLATTING/street-reveal.mp4) · 5/5 · Opening shot  
`2026-08-13 22-46-33.mp4` · 00:00:05 – 00:00:16 · 11 seconds

The viewpoint rises behind a line of cars. Trees, boundary walls and both curbs come into view. Establishes the reconstructed setting and the scale of the traffic models.

*Review note* — Sky and tree edges break up near the reconstruction limits.

### 02 · Reading the road from above

[02_GAUSSIAN_SPLATTING/overhead.mp4](02_GAUSSIAN_SPLATTING/overhead.mp4) · 4/5 · Site overview  
`cds_road_cross.mp4` · 00:46:38 – 00:46:54 · 16 seconds

Traffic passes between two landscaped edges seen from above the rooftops. Shows the usable road corridor and the limits of the surrounding geometry.

*Review note* — White gaps and the black upper band are in the original viewport.

### 03 · The street drops away

[03_SIMULATION_SETUP/layer-toggle.mp4](03_SIMULATION_SETUP/layer-toggle.mp4) · 5/5 · Scene assembly  
`2026-08-13 22-46-33.mp4` · 00:00:23 – 00:00:35 · 12 seconds

The textured surroundings disappear. Vehicles remain on a dark grid before the street returns with a tiled surface. Separates vehicle placement from the visible road and surrounding buildings.

*Review note* — Visibility changes alone cannot establish collision boundaries.

### 04 · Foot placement on the grid

[04_HUMANOID_SETUP/front-stride.mp4](04_HUMANOID_SETUP/front-stride.mp4) · 5/5 · Robot introduction  
`2026-08-13 21-08-34.mp4` · 00:01:17 – 00:01:29 · 12 seconds

The G1 turns into a frontal view, takes several steps and settles with both feet down. The grid and shadow make foot placement easy to follow.

*Review note* — Control inputs are off screen.

### 05 · Two streams on a bare grid

[05_TRAFFIC_SIMULATION/lane-flow.mp4](05_TRAFFIC_SIMULATION/lane-flow.mp4) · 4/5 · Traffic logic  
`2026-08-13 21-08-34.mp4` · 00:05:36 – 00:05:54 · 18 seconds

Cars and auto-rickshaws travel in opposing rows as the editor view rotates. Makes traffic direction and spacing visible without the textured road.

*Review note* — The selected object and rotation handles remain visible.

### 06 · A scan beside the street

[06_LIDAR_AND_RVIZ/split-view.mp4](06_LIDAR_AND_RVIZ/split-view.mp4) · 5/5 · Perception introduction  
`cds_road_cross.mp4` · 00:00:16 – 00:00:34 · 18 seconds

A sparse patch becomes a dense white point cloud in RViz while vehicles move in the adjacent Isaac Sim viewport. Pairs a sensor visualization with the simulated scene in one desktop capture.

*Review note* — The masked console contains a ROS2_LiDAR graph error. Live synchronization and pipeline health are unverified.

### 07 · Inside the scan rings

[06_LIDAR_AND_RVIZ/scan-orbit.mp4](06_LIDAR_AND_RVIZ/scan-orbit.mp4) · 4/5 · Perception detail  
`cds_road_cross.mp4` · 00:31:09 – 00:31:29 · 20 seconds

The view swings across concentric white returns, a central void and tall surfaces. Shows the spatial pattern of the scan at close range.

*Review note* — Rapid viewpoint changes and dense points increase compression artifacts. Use the master for editing.

### 08 · From white points to color

[06_LIDAR_AND_RVIZ/color-switch.mp4](06_LIDAR_AND_RVIZ/color-switch.mp4) · 5/5 · Perception centerpiece  
`2026-08-13 21-08-34.mp4` · 01:24:28 – 01:24:47 · 19 seconds

A tilted view of the grid changes from white points to red, orange and green as the viewpoint rotates. The color change makes vertical structures easier to distinguish from the ground.

*Review note* — The display mapping is unknown. Avoid naming the encoded quantity.

### 09 · Into the lane

[07_NAVIGATION_EXPERIMENTS/rickshaw.mp4](07_NAVIGATION_EXPERIMENTS/rickshaw.mp4) · 5/5 · Lead experiment  
`2026-08-13 21-08-34.mp4` · 01:09:46 – 01:10:02 · 16 seconds

A rickshaw passes beside the G1. The robot steps sideways toward the dashed line as a red car enters from the left. The fixed road markings make partial crossing progress visible.

*Review note* — Brief overlap with the rickshaw is ambiguous. No completed crossing is visible.

### 10 · Vehicles occupy the same space

[08_FAILURES_AND_COLLISIONS/overlap.mp4](08_FAILURES_AND_COLLISIONS/overlap.mp4) · 4/5 · Simulation limitations  
`2026-08-13 21-08-34.mp4` · 01:10:12 – 01:10:27 · 15 seconds

A red car emerges through the silhouette of a stationary white vehicle while the G1 keeps stepping. Highlights a mismatch between visible street geometry and moving traffic.

*Review note* — The white car may belong to the reconstruction. The collision configuration is unknown.

### 11 · Contact with the red car

[08_FAILURES_AND_COLLISIONS/red-car.mp4](08_FAILURES_AND_COLLISIONS/red-car.mp4) · 5/5 · Closing failure analysis  
`2026-08-13 21-08-34.mp4` · 01:00:15 – 01:00:32 · 17 seconds

The G1 falls before the car arrives. It reappears upright against the car’s side around 01:00:25, flies left and appears upright again. The strongest visible example of a simulated impact and discontinuous recovery.

*Review note* — The earlier fall precedes contact. No force data or reset commands are visible.

## Street capture

Ten of sixteen JPEGs from the Road Crossing photo directory were selected. The first group covers the divided road. The second covers overlapping side-street views. These are reconstruction references. Exact frame-to-model correspondence is unverified. The 1200 × 900 review copies have no EXIF or GPS tags. Localized masks cover faces, plates and contact or location details where visible. Architecture remains recognizable. Use original files for reconstruction.

|Original|Reviewed copy|Suggested use|Privacy edit|
|---|---|---|---|
|IMG_0194.jpg|[Across the divider](01_REAL_WORLD_PHOTOS/street_194.jpg)|Low barriers and a railing separate the carriageways. Compare the scaffolded facade with frame 205.|Metadata removal only|
|IMG_0200.jpg|[Road edge and drainage](01_REAL_WORLD_PHOTOS/street_200.jpg)|The curb, puddle and median converge toward a distant bend.|Local masking|
|IMG_0203.jpg|[Median perspective](01_REAL_WORLD_PHOTOS/street_203.jpg)|A centered sightline gives a direct read of lane widths and opposing traffic.|Local masking|
|IMG_0205.jpg|[Facade overlap](01_REAL_WORLD_PHOTOS/street_205.jpg)|A second angle on the construction fence and tree line from frame 194.|Metadata removal only|
|IMG_0223.jpg|[Approach lane](01_REAL_WORLD_PHOTOS/street_223.jpg)|Vehicles provide scale against the long wall also seen in frame 200.|Local masking|
|IMG_0241.jpg|[Side street axis](01_REAL_WORLD_PHOTOS/street_241.jpg)|Utility lines, a broken road surface and a gate give depth cues along the side street.|Local masking|
|IMG_0244.jpg|[Corner approach](01_REAL_WORLD_PHOTOS/street_244.jpg)|The view turns across a glass corner toward a raised driveway and barrier arm.|Metadata removal only|
|IMG_0245.jpg|[Driveway alignment](01_REAL_WORLD_PHOTOS/street_245.jpg)|A frontal view of the same barrier reveals the ramp and reflections in the road.|Local masking|
|IMG_0246.jpg|[Beyond the gate](01_REAL_WORLD_PHOTOS/street_246.jpg)|The gate moves to the left edge as the view opens onto the next stretch of street.|Local masking|
|IMG_0253.jpg|[Reverse angle](01_REAL_WORLD_PHOTOS/street_253.jpg)|The dark gates from frame 241 are visible across standing water from another viewpoint.|Local masking|
