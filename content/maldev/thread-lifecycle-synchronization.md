---
id: thread-lifecycle-synchronization
title: "Thread Lifecycle & Synchronization"
category: "WINDOWS API / THREADS"
summary: "Follow a thread from creation to termination, wait for completion and close the owning handle."
readTime: "7 MIN READ"
tags: ["windows-api"]
---

## Thread object and handle

CreateThread creates a thread in the calling process and returns a handle to the thread object. The thread object becomes signaled when the thread terminates. The handle is a resource owned by the caller and remains open until it is closed.

The lifetime of the thread and the lifetime of the handle are related but different. A thread can terminate while the handle remains valid for querying its exit status or waiting on the object.

## Waiting for completion

WaitForSingleObject can wait for the thread object to become signaled. A finite timeout lets a caller handle a thread that does not complete within the expected interval. Always inspect the wait result rather than assuming the wait succeeded.

After successful completion, GetExitCodeThread can retrieve the thread exit code. CloseHandle releases the caller’s reference to the thread object.

## Minimal thread example

This example starts a worker routine in the current process, waits for it and then closes the thread handle.

```cpp
#include <Windows.h>
#include <iostream>

DWORD WINAPI Worker(void*) {
    return 42;
}

int main() {
    HANDLE thread = CreateThread(
        nullptr, 0, Worker, nullptr, 0, nullptr
    );

    if (thread == nullptr) {
        std::cerr << "CreateThread failed: "
                  << GetLastError() << '\n';
        return 1;
    }

    const DWORD waitResult = WaitForSingleObject(thread, INFINITE);
    if (waitResult == WAIT_OBJECT_0) {
        DWORD exitCode = 0;
        GetExitCodeThread(thread, &exitCode);
        std::cout << "Worker exit code: " << exitCode << '\n';
    }

    CloseHandle(thread);
    return 0;
}
```

## Common implementation checks

Check every handle-returning API against nullptr or INVALID_HANDLE_VALUE as appropriate. Check wait results separately from API creation results, and close each owned handle exactly once.

For larger programs, prefer an RAII wrapper so handles are closed even when an early return or exception occurs.
