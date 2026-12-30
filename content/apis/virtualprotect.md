---
id: "VirtualProtect"
name: "VirtualProtect"
category: "memory"
description: "Changes the protection on committed pages in the calling process virtual address space."
docs: "https://learn.microsoft.com/windows/win32/api/memoryapi/nf-memoryapi-virtualprotect"
---

## Function prototype

```cpp
BOOL VirtualProtect(
    LPVOID lpAddress,
    SIZE_T dwSize,
    DWORD flNewProtect,
    PDWORD lpflOldProtect
);
```

## Arguments

| Type | Parameter | Description |
| --- | --- | --- |
| `LPVOID` | `lpAddress` | Requested base address, or the address to inspect or modify, depending on the API. |
| `SIZE_T` | `dwSize` | Size of the memory region or buffer, in bytes. |
| `DWORD` | `flNewProtect` | New page-protection value to apply. |
| `PDWORD` | `lpflOldProtect` | Output pointer receiving the previous protection value for the first affected page. |

## Structures and related types

This prototype does not expose a dedicated application-defined structure parameter. Its handles, pointer types, flags and callback types are still part of the API contract. Verify required access rights, pointer validity, buffer sizing and object lifetime against the Microsoft documentation.

## Usage example

The following C++ example demonstrates a basic call pattern. Review the return value and API-specific error contract before adapting it.

```cpp
#include <Windows.h>
#include <iostream>

int main() {
    void* region = VirtualAlloc(nullptr, 4096, MEM_RESERVE | MEM_COMMIT, PAGE_READWRITE);
    if (!region) return 1;

    DWORD oldProtect = 0;
    if (!VirtualProtect(region, 4096, PAGE_READONLY, &oldProtect)) {
        std::cerr << "VirtualProtect failed: " << GetLastError() << '\n';
        VirtualFree(region, 0, MEM_RELEASE);
        return 1;
    }

    VirtualProtect(region, 4096, oldProtect, &oldProtect);
    VirtualFree(region, 0, MEM_RELEASE);
    return 0;
}
```

## Notes and behaviour

The affected pages must be committed. The old protection value is returned through lpflOldProtect; preserve it when a test needs to restore the original state.

## Official documentation

[Microsoft Learn — VirtualProtect](https://learn.microsoft.com/windows/win32/api/memoryapi/nf-memoryapi-virtualprotect)
