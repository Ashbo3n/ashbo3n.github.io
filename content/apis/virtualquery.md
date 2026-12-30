---
id: "VirtualQuery"
name: "VirtualQuery"
category: "memory"
description: "Retrieves information about a range of pages in the calling process virtual address space."
docs: "https://learn.microsoft.com/windows/win32/api/memoryapi/nf-memoryapi-virtualquery"
---

## Function prototype

```cpp
SIZE_T VirtualQuery(
    LPCVOID lpAddress,
    PMEMORY_BASIC_INFORMATION lpBuffer,
    SIZE_T dwLength
);
```

## Arguments

| Type | Parameter | Description |
| --- | --- | --- |
| `LPCVOID` | `lpAddress` | Requested base address, or the address to inspect or modify, depending on the API. |
| `PMEMORY_BASIC_INFORMATION` | `lpBuffer` | Pointer to the structure or data buffer that receives API output. |
| `SIZE_T` | `dwLength` | Size, in bytes, of the output structure or buffer supplied by the caller. |

## Structures and related types

The output buffer is a MEMORY_BASIC_INFORMATION structure. Its fields describe the queried region, including BaseAddress, AllocationBase, RegionSize, State, Protect and Type. Initialise the structure to zero before the call and inspect only the fields documented for the returned size.

## Usage example

The following C++ example demonstrates a basic call pattern. Review the return value and API-specific error contract before adapting it.

```cpp
#include <Windows.h>
#include <iostream>

int main() {
    int value = 42;
    MEMORY_BASIC_INFORMATION info{};
    const SIZE_T result = VirtualQuery(&value, &info, sizeof(info));

    if (result == 0) {
        std::cerr << "VirtualQuery failed: " << GetLastError() << '\n';
        return 1;
    }
    std::cout << "Region size: " << info.RegionSize << '\n';
    return 0;
}
```

## Notes and behaviour

The returned byte count indicates the amount of information written. Inspect State, Protect, Type, RegionSize and AllocationBase as appropriate.

## Official documentation

[Microsoft Learn — VirtualQuery](https://learn.microsoft.com/windows/win32/api/memoryapi/nf-memoryapi-virtualquery)
