---
id: "ReadProcessMemory"
name: "ReadProcessMemory"
category: "process"
description: "Reads data from a specified area of memory in a process that the caller can access."
docs: "https://learn.microsoft.com/windows/win32/api/memoryapi/nf-memoryapi-readprocessmemory"
---

## Function prototype

```cpp
BOOL ReadProcessMemory(
    HANDLE hProcess,
    LPCVOID lpBaseAddress,
    LPVOID lpBuffer,
    SIZE_T nSize,
    SIZE_T *lpNumberOfBytesRead
);
```

## Arguments

| Type | Parameter | Description |
| --- | --- | --- |
| `HANDLE` | `hProcess` | Handle to the process whose address space is accessed. |
| `LPCVOID` | `lpBaseAddress` | Address in the target process at which the operation begins. |
| `LPVOID` | `lpBuffer` | Pointer to the structure or data buffer that receives API output. |
| `SIZE_T` | `nSize` | Number of bytes requested for the transfer. |
| `SIZE_T *` | `lpNumberOfBytesRead` | Optional output pointer that receives the number of bytes actually read. |

## Structures and related types

This prototype does not expose a dedicated application-defined structure parameter. Its handles, pointer types, flags and callback types are still part of the API contract. Verify required access rights, pointer validity, buffer sizing and object lifetime against the Microsoft documentation.

## Usage example

The following C++ example demonstrates a basic call pattern. Review the return value and API-specific error contract before adapting it.

```cpp
#include <Windows.h>
#include <iostream>

int main() {
    DWORD source = 42;
    DWORD destination = 0;
    SIZE_T bytesRead = 0;

    const BOOL ok = ReadProcessMemory(
        GetCurrentProcess(), &source, &destination,
        sizeof(destination), &bytesRead
    );

    if (!ok) {
        std::cerr << "ReadProcessMemory failed: " << GetLastError() << '\n';
        return 1;
    }
    std::cout << destination << " / " << bytesRead << " bytes\n";
    return 0;
}
```

## Notes and behaviour

The process handle needs the documented process VM read access. Validate the return value and the number of bytes reported.

## Official documentation

[Microsoft Learn — ReadProcessMemory](https://learn.microsoft.com/windows/win32/api/memoryapi/nf-memoryapi-readprocessmemory)
