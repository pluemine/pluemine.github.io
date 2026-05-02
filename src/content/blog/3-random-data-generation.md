---
title: "The Art of Code Optimization: Engineering 4.58x Faster Data Pipelines"
date: "Oct 01, 2024"
excerpt: "A deep dive into how I optimized synthetic data generation for Thai TrOCR, achieving massive performance gains through algorithmic refinement."
tags: ["Performance", "Python", "Data Engineering"]
author: "Suchut Sapsathien"
readingTime: "6 min read"
mark: "4.58x"
---

# Code Optimization in Practice

As a **Data Science & AI Engineer**, I believe that high-performance systems are built on two pillars: **modular architecture** and **surgical optimization**. This project, [Random Data Generation](https://github.com/pluemine/random-data-generation/), serves as a core case study in how I approach technical bottlenecks.

## The Challenge

During the development of **Thai TrOCR**, we needed to generate tens of millions of unique training images. The baseline data generation was becoming a major bottleneck in our pipeline. I experimented with this repository to push the limits of Python's execution speed for synthetic data creation.

## Optimization Strategy

I implemented a three-tier optimization strategy to balance complexity and performance:

1.  **Baseline:** Standard Python implementation using basic random libraries.
2.  **Level 1:** Algorithmic refinement, pre-calculating character sets and reducing string concatenation overhead.
3.  **Level 2:** Complete architectural shift utilizing **precomputed necessary data** and advanced random selection techniques to eliminate redundant CPU cycles.

---

## 📊 Benchmark Results

Testing conducted on an **Apple M3 Pro** (11-core CPU) across 1,000,000 iterations for the `currency` data type.

| Optimization Level    | Execution Time | Peak Memory | Speedup   |
| --------------------- | -------------- | ----------- | --------- |
| **Non-Optimized**     | 7.43s          | 132.16 MB   | Baseline  |
| **Optimized Level 1** | 4.37s          | 123.29 MB   | **1.70x** |
| **Optimized Level 2** | 1.62s          | 123.25 MB   | **4.58x** |

---

## Technical Deep Dive

### Algorithmic Improvements (Level 2)

The **4.58x speedup** was achieved by moving away from repetitive function calls within the generation loop. By shifting the workload to a **precomputed lookup strategy**, I reduced the O(n) complexity of character selection down to nearly O(1).

### Domain-Specific Performance

While the focus was on speed, maintaining the **aesthetic and structural integrity** of the data (Phone numbers, License plates, Currencies) was paramount for training a robust OCR model.

| Data Type          | Iterations | Mean Time (Level 2) |
| ------------------ | ---------- | ------------------- |
| **Numerics**       | 1,000,000  | **1.05s**           |
| **Currencies**     | 1,000,000  | **1.62s**           |
| **License Plates** | 1,000,000  | **2.32s**           |
| **Phone Numbers**  | 1,000,000  | **3.42s**           |

## Conclusion

This project is a testament to my philosophy: **"Optimizing every layer of the technical stack to ensure systems are not only intelligent but also lean, fast, and scalable."**

You can explore the full implementation and run your own benchmarks here:
👉 [pluemine/random-data-generation](https://github.com/pluemine/random-data-generation/)
