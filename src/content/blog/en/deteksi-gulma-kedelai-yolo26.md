---
title: 'Soybean and weed detection with YOLO26 on UAV images'
description: 'Soybean 2021 Almalybak UAV image dataset: 640x640 tiling with 20% overlap, YOLO26n training, mAP50 0.605, and the YOLO26s comparison.'
dek: 'Final project report for the Kecerdasan Buatan assignment, 2026'
pubDate: 2026-12-12
tags: ['yolo26', 'object-detection', 'tiling', 'soybean', 'weeds']
lang: 'en'
translatedFrom: 'deteksi-gulma-kedelai-yolo26'
draft: false
---

We applied the YOLO26 object detection model on UAV aerial images to tell soybean (Glycine max) and weeds apart. We used the Soybean 2021 Almalybak dataset. It covers 248 complete labeled images out of 252 images that have a label file; four more are left out because they fall in a buffer zone or are duplicates. The images are 4000 × 2250 pixels, with 33,299 annotation boxes in total across three acquisition dates (19 May, 9 June, and 23 June 2021).

Objects on these images are small. The median box side is only 12.7 pixels, and 67% of boxes are below the 16-pixel threshold. Without cropping, most objects are too small to be recognized.

## PREPROCESSING DECISIONS

Decisions we made:

- Split by date, in blocks, not random per image. Test images come from the later part of the flight order that never appeared in training, so test scores are more honest.
- Tiling into 640 × 640 on the original resolution with 20% overlap. It yields 8,578 tiles: 6,844 train tiles, 838 validation tiles, and 896 test tiles.
- Removal of three classes: Bed, Chenopodium album, and Apera spica-venti. After the remap, data.yaml lists 9 classes.

The class composition is unbalanced. Glycine max has 10,859 boxes (32.6%), while several weeds have only dozens.

## YOLO26N TRAINING

Our main model is YOLO26n, pretrained on COCO, through the Ultralytics library. Config: Adam, initial learning rate 0.001, batch 16, 50 epochs total, imgsz 640, and a checkpoint every 10 epochs. Training used a single GPU in a Kaggle environment. 50 epochs finished in 3,718 seconds (about 62 minutes), or 74 seconds per epoch. Ultralytics stores the weight chosen by mAP50-95, not the last epoch.

## EVALUATION RESULTS

Main evaluation uses the stored weight on the test tile split: 896 tiles from 25 test images, with 7,704 ground-truth objects in total. Abutilon theophrastia has no objects on the test data, so macro is computed over 8 measured classes.

The model reaches mAP50 macro 0.605; mAP50 weighted 0.703; mAP50-95 macro 0.304; mAP50-95 weighted 0.350; precision 0.648 (weighted 0.731); recall 0.571 (weighted 0.642).

On the 0 to 1 scale, 0.605 is not 60.5% of objects correct. Macro gives equal weight to each class, while weighted follows instance counts. Because soybean has many more objects, the weighted value is higher.

Per class, Glycine max leads with AP50 0.959 and 94.1% of objects caught at IoU ≥ 0.5. Convolvulus arvensis is weak with AP50 0.151 and 10.8% of objects caught.

Localization quality: mean IoU of caught objects is 0.768; 61.2% of ground-truth objects are caught. The model's main weakness is recall, not box position accuracy.

## YOLO26N VS YOLO26S COMPARISON

The comparison model, YOLO26s, was trained for 100 epochs on an RTX 3060 GPU, with the data pipeline rebuilt: tile overlap 30%, different background-tile proportion, and Abutilon theophrastia removed. Total time is 4.7 times longer: 17,569 seconds against 3,718 seconds, and 176 s per epoch against 74 s per epoch. On its own split, mAP50 macro for YOLO26s is 0.505 and mAP50-95 is 0.236, below YOLO26n. On validation data, the two are nearly equal: mAP50 0.579 vs 0.567.

Because the two experiments used different test splits, these results are indicative. To check, both models were run on the same test set: 896 tiles, 8 classes. On that set, mAP50 macro is 0.517 for YOLO26n versus 0.505 for YOLO26s, and mAP50-95 is 0.267 versus 0.266. The gap is much smaller. This finding confirms that most of the difference comes from the split and data pipeline, not model capacity alone.

## IMAGE AND VIDEO SIMULATION

The model was trained on tiles, so test images of 4000 × 2250 are processed with a sliding window of 640 pixels (20% overlap), then all boxes are merged and filtered per class with NMS. Six test images from the test split are visualized.

The video simulation slides a 1280 × 720 window 12 pixels per frame over two test images, at 25 fps: 454 frames or about 18 seconds. This is a simulation, not a real drone flight recording.

## WHAT WE LEARNED

- Cropping images is needed because objects are too small on imgsz 640.
- Splitting data by date avoids data leakage.
- Evaluation at tile level is not identical to evaluation on full images.
- Classes that are rare become the main weakness.
- Model comparison needs the same test set.

## FIND ME ON LINKEDIN AND INSTAGRAM!

- https://www.linkedin.com/in/muhammad-yusuf-sintara-37b383372/
- https://www.instagram.com/keinan_2117/
- https://github.com/keinan21/yolo26-deteksi-gulma-kedelai
