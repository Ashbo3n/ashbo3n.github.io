---
id: virtual-memory-regions-protection
title: "Virtual Memory: Regions & Protection"
category: "WINDOWS API / MEMORY"
summary: "Understand reservation, commitment, page protection and how to inspect memory regions through documented APIs."
readTime: "8 MIN READ"
tags: ["memory", "windows-api"]
---

## Address-space regions

A process address space is divided into regions with allocation and protection attributes. When inspecting memory, distinguish the base address of an allocation from the start and size of an individual region returned by VirtualQuery.

The state field identifies whether pages are free, reserved or committed. The protection field describes the current access permissions for a committed region. These values describe different aspects of the region and should not be conflated.

## Reserve versus commit

Reserving address space establishes a range without necessarily committing physical or paging-file-backed storage to every page. Committing pages makes storage available within an already reserved range. Releasing an allocation and decommitting pages are also distinct operations.

For a controlled test, allocate a small region in the current process, inspect its state, commit a page, inspect it again, and release the allocation. Record the return values and the exact size passed to each API.

## A small allocation example

The snippet allocates and releases a small region in the current process. It is intended to demonstrate API lifecycle and return-value checks.

```cpp
#include <Windows.h>
#include <iostream>

int main() {
    constexpr SIZE_T regionSize = 4096;
    void* region = VirtualAlloc(
        nullptr, regionSize,
        MEM_RESERVE | MEM_COMMIT,
        PAGE_READWRITE
    );

    if (region == nullptr) {
        std::cerr << "VirtualAlloc failed: "
                  << GetLastError() << '\n';
        return 1;
    }

    VirtualFree(region, 0, MEM_RELEASE);
    return 0;
}
```

## Inspect and verify

VirtualQuery reports information about a region in the calling process. Compare the returned RegionSize, State, Protect and Type values before and after the operation you are testing.

A good note includes the requested size, page alignment assumptions, API return value, error code on failure and the observed region attributes. Do not infer a protection change from the requested parameter alone; verify the resulting state.
