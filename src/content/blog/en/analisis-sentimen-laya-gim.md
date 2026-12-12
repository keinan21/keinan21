---
title: 'LaYA: a decision model for game review sentiment analysis'
description: 'Evaluation of seven models, 13 games, and 7,079 test reviews for game review sentiment analysis.'
dek: 'Evaluation of the LaYA model on game review sentiment across platforms'
pubDate: 2026-12-12
tags: ['nlp', 'machine-learning', 'sentiment', 'decision-model', 'bert']
lang: 'en'
translatedFrom: 'analisis-sentimen-laya-gim'
draft: false
---

External testing of game review sentiment analysis shows one pattern: larger models are not automatically more accurate. We compared seven models on 13 game titles and 7,079 test reviews, then tested the hypothesis that a System One decision model, like LaYA, is superior on accuracy.

## INTRODUCTION

Game reviews are short text rich in mixed vocabulary: formal language, slang, memes, and technical terms collide. The meaning of a review often depends on the cultural context of the community, and the Steam and PlayStation Store platforms use different mechanisms to recommend products. A model trained on one platform is not guaranteed to work on the other platform. That is why we used the same external test protocol for all models: test data was not used during training, and the primary metric is the mean Macro-F1 across 13 games.

## DESIGN OF LAYA

LaYA is a non-autoregressive decision model. Its architecture uses a ModernBERT-large encoder with 394.8 million parameters, then adds a two-layer decision head with 26.5 million parameters. Total LaYA has 421 million parameters. LaYA takes review text and typed questions, then returns a typed decision together with probabilities in a single forward pass. There is no decoder and no token generation.

LaYA weights are available on Hugging Face: https://huggingface.co/keinan21/laya-game-sentiment-weights (4.13 GB, 30 files). Source code at https://github.com/keinan21/laya-game-sentiment.

## DATA AND PROTOCOL

The test set contains 7,079 reviews from 13 games that were not used during training. Twelve Steam games and one game, GTA VI, from the PlayStation Store. Seven models were compared: LaYA, DeBERTa-v3, RoBERTa-large, RoBERTa-base, DistilRoBERTa, DistilBERT, and TF-IDF + logistic regression.

<p class="table-label">Table 1: Mean Macro-F1 on 13 games</p>

| Model | Params (M) | Macro-F1 |
|---|---|---|
| RoBERTa-large | 355 | 0.9376 |
| DeBERTa-v3 | 184 | 0.9369 |
| LaYA | 421 | 0.9282 |
| RoBERTa-base | 125 | 0.9246 |
| DistilRoBERTa | 82 | 0.9134 |
| DistilBERT | 66 | 0.8986 |
| TF-IDF + LogReg | parameter-free | 0.8621 |

LaYA ranks third of the seven models.

## KEY RESULTS

LaYA reaches a mean Macro-F1 of 0.9282, below RoBERTa-large (0.9376) and DeBERTa-v3 (0.9369). Friedman test on 13 game blocks gives χ² = 58.07; p < 0.001; Kendall's W = 0.744. Holm test for LaYA versus RoBERTa-large gives p = 0.074, so the difference is not significant. Bootstrap DeBERTa-v3 versus LaYA: difference +0.009, P(DeBERTa > LaYA) = 0.992. The hypothesis that a System One decision model is superior on accuracy is not supported. LaYA wins on 2 of 13 games and records an efficiency ratio of 0.220 per 100 million parameters, lower than other transformer models.

## PRACTICAL IMPLICATIONS

DeBERTa-v3 gives accuracy statistically tied with RoBERTa-large, with 184 million parameters. DistilRoBERTa gives the strongest compromise between size and accuracy: 0.9134 with 82 million parameters. LaYA makes sense if the requirement is a uniform decision interface in a single forward pass, not if the objective is Macro-F1 per parameter. TF-IDF + logistic regression is a cheap baseline for filtering. This study does not measure latency and cost, so the efficiency claim for the System One category is not yet measurable.

## CONCLUSION

This study does not support the hypothesis that a System One decision model is superior on accuracy. LaYA ranks third with a mean Macro-F1 of 0.9282. Model choice should follow the goal: accuracy with small size, a compromise between size and accuracy, or one forward pass for typed decisions. LaYA weights are on Hugging Face, source code on GitHub, and this article is on the portfolio.

- LinkedIn: https://www.linkedin.com/in/muhammad-yusuf-sintara-37b383372/
- Instagram: https://www.instagram.com/@keinan_2117/
