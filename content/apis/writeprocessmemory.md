---
id: "WriteProcessMemory"
name: "WriteProcessMemory"
category: "process"
description: "Writes data to an area of memory in a specified process, subject to access checks and memory constraints."
docs: "https://learn.microsoft.com/windows/win32/api/memoryapi/nf-memoryapi-writeprocessmemory"
---

## Function prototype

```cpp
BOOL WriteProcessMemory(
    HANDLE hProcess,
    LPVOID lpBaseAddress,
    LPCVOID lpBuffer,
    SIZE_T nSize,
    SIZE_T *lpNumberOfBytesWritten
);
```

## Arguments

| Type | Parameter | Description |
| --- | --- | --- |
| `HANDLE` | `hProcess` | Handle to the process whose address space is accessed. |
| `LPVOID` | `lpBaseAddress` | Address in the target process at which the operation begins. |
| `LPCVOID` | `lpBuffer` | Pointer to the structure or data buffer that receives API output. |
| `SIZE_T` | `nSize` | Number of bytes requested for the transfer. |
| `SIZE_T *` | `lpNumberOfBytesWritten` | Optional output pointer that receives the number of bytes actually written. |

## Structures and related types

This prototype does not expose a dedicated application-defined structure parameter. Its handles, pointer types, flags and callback types are still part of the API contract. Verify required access rights, pointer validity, buffer sizing and object lifetime against the Microsoft documentation.

## Usage example

The following C++ example demonstrates a basic call pattern. Review the return value and API-specific error contract before adapting it.

```cpp
#include <Windows.h>
#include <iostream>

int main() {
    DWORD value = 7;
    DWORD replacement = 9;
    SIZE_T bytesWritten = 0;

    const BOOL ok = WriteProcessMemory(
        GetCurrentProcess(), &value, &replacement,
        sizeof(replacement), &bytesWritten
    );

    if (!ok) {
        std::cerr << "WriteProcessMemory failed: " << GetLastError() << '\n';
        return 1;
    }
    std::cout << value << " / " << bytesWritten << " bytes\n";
    return 0;
}
```

## Notes and behaviour

Requires a process handle with the documented VM write and operation rights. The target range must be writable for the operation.

## Official documentation

[Microsoft Learn — WriteProcessMemory](https://learn.microsoft.com/windows/win32/api/memoryapi/nf-memoryapi-writeprocessmemory)
