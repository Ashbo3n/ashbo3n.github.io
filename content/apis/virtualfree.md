---
id: "VirtualFree"
name: "VirtualFree"
category: "memory"
description: "Releases or decommits a region of pages in the calling process virtual address space."
docs: "https://learn.microsoft.com/windows/win32/api/memoryapi/nf-memoryapi-virtualfree"
---

## Function prototype

```cpp
BOOL VirtualFree(
    LPVOID lpAddress,
    SIZE_T dwSize,
    DWORD dwFreeType
);
```

## Arguments

| Type | Parameter | Description |
| --- | --- | --- |
| `LPVOID` | `lpAddress` | Requested base address, or the address to inspect or modify, depending on the API. |
| `SIZE_T` | `dwSize` | Size of the memory region or buffer, in bytes. |
| `DWORD` | `dwFreeType` | Flag selecting whether pages are decommitted or the complete reservation is released. |

## Structures and related types

This prototype does not expose a dedicated application-defined structure parameter. Its handles, pointer types, flags and callback types are still part of the API contract. Verify required access rights, pointer validity, buffer sizing and object lifetime against the Microsoft documentation.

## Usage example

The following C++ example demonstrates a basic call pattern. Review the return value and API-specific error contract before adapting it.

```cpp
#include <Windows.h>
#include <iostream>

int main() {
    void* region = VirtualAlloc(
        nullptr, 4096, MEM_RESERVE | MEM_COMMIT, PAGE_READWRITE
    );
    if (region == nullptr) {
        std::cerr << "VirtualAlloc failed: " << GetLastError() << '\n';
        return 1;
    }

    if (!VirtualFree(region, 0, MEM_RELEASE)) {
        std::cerr << "VirtualFree failed: " << GetLastError() << '\n';
        return 1;
    }
    return 0;
}
```

## Notes and behaviour

MEM_RELEASE releases the entire reserved region and requires dwSize to be zero. MEM_DECOMMIT has different size semantics.

## Official documentation

[Microsoft Learn — VirtualFree](https://learn.microsoft.com/windows/win32/api/memoryapi/nf-memoryapi-virtualfree)
