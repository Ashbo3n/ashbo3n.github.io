---
id: "VirtualAlloc"
name: "VirtualAlloc"
category: "memory"
description: "Reserves, commits or performs both operations for a region of pages in the calling process virtual address space."
docs: "https://learn.microsoft.com/windows/win32/api/memoryapi/nf-memoryapi-virtualalloc"
---

## Function prototype

```cpp
LPVOID VirtualAlloc(
    LPVOID lpAddress,
    SIZE_T dwSize,
    DWORD flAllocationType,
    DWORD flProtect
);
```

## Arguments

| Type | Parameter | Description |
| --- | --- | --- |
| `LPVOID` | `lpAddress` | Requested base address, or the address to inspect or modify, depending on the API. |
| `SIZE_T` | `dwSize` | Size of the memory region or buffer, in bytes. |
| `DWORD` | `flAllocationType` | Flags that select reservation and/or commitment behaviour. |
| `DWORD` | `flProtect` | Initial page protection applied to committed pages. |

## Structures and related types

This prototype does not expose a dedicated application-defined structure parameter. Its handles, pointer types, flags and callback types are still part of the API contract. Verify required access rights, pointer validity, buffer sizing and object lifetime against the Microsoft documentation.

## Usage example

The following C++ example demonstrates a basic call pattern. Review the return value and API-specific error contract before adapting it.

```cpp
#include <Windows.h>
#include <iostream>

int main() {
    constexpr SIZE_T regionSize = 4096;
    void* region = VirtualAlloc(
        nullptr, regionSize, MEM_RESERVE | MEM_COMMIT, PAGE_READWRITE
    );

    if (region == nullptr) {
        std::cerr << "VirtualAlloc failed: " << GetLastError() << '\n';
        return 1;
    }

    std::cout << "Allocated at " << region << '\n';
    VirtualFree(region, 0, MEM_RELEASE);
    return 0;
}
```

## Notes and behaviour

Allocation type flags distinguish reserve and commit behaviour. The returned address is page-aligned; release allocations with VirtualFree using the appropriate parameters.

## Official documentation

[Microsoft Learn — VirtualAlloc](https://learn.microsoft.com/windows/win32/api/memoryapi/nf-memoryapi-virtualalloc)
