---
id: apcs-alertable-execution
title: "APCs & Alertable Execution"
category: "WINDOWS API / ASYNCHRONOUS EXECUTION"
summary: "Understand APC queuing, thread alertable states and why a successful queue operation does not prove execution."
readTime: "6 MIN READ"
tags: ["memory", "windows-api"]
---

## The APC model

An asynchronous procedure call associates a routine with a particular thread. Queueing the request and executing the routine are separate events. The return value of the queueing API indicates whether the request was accepted; it does not indicate that the target routine has run.

For user-mode APCs, delivery depends on the target thread entering an alertable wait state. A thread blocked in a non-alertable wait does not process a queued user APC merely because the queue operation succeeded.

## Alertable waits

WaitForSingleObjectEx and WaitForMultipleObjectsEx provide alertable variants. When the alertable parameter is enabled, the wait can return with WAIT_IO_COMPLETION after an APC routine has been processed.

A controlled experiment should use a thread owned by the test program, a simple callback and a documented alertable wait. Record the queue result, wait result and callback-side evidence separately.

## What to record

Record the thread identifier, whether the thread reached an alertable wait, the API return values and the observable callback result. Do not treat “queued” and “executed” as synonyms.

This distinction is useful when debugging asynchronous I/O, callbacks and other APIs that rely on a thread entering a particular wait state.
