---
id: "CreateFileW"
name: "CreateFileW"
category: "file"
description: "Creates or opens a file, directory, physical device or other I/O object."
docs: "https://learn.microsoft.com/windows/win32/api/fileapi/nf-fileapi-createfilew"
---

## Function prototype

```cpp
HANDLE CreateFileW(
    LPCWSTR lpFileName,
    DWORD dwDesiredAccess,
    DWORD dwShareMode,
    LPSECURITY_ATTRIBUTES lpSecurityAttributes,
    DWORD dwCreationDisposition,
    DWORD dwFlagsAndAttributes,
    HANDLE hTemplateFile
);
```

## Arguments

| Type | Parameter | Description |
| --- | --- | --- |
| `LPCWSTR` | `lpFileName` | Path of the file or I/O object to open or create. |
| `DWORD` | `dwDesiredAccess` | Access mask describing the process operations requested by the caller. |
| `DWORD` | `dwShareMode` | Sharing flags that control whether other opens may read, write or delete the object. |
| `LPSECURITY_ATTRIBUTES` | `lpSecurityAttributes` | Optional SECURITY_ATTRIBUTES controlling security descriptor and handle inheritance. |
| `DWORD` | `dwCreationDisposition` | Action to take when the file exists or does not exist. |
| `DWORD` | `dwFlagsAndAttributes` | File attributes and flags controlling I/O behaviour. |
| `HANDLE` | `hTemplateFile` | Input or output parameter. Follow the documented type, direction, valid values and lifetime requirements. |

## Structures and related types

LPSECURITY_ATTRIBUTES points to a SECURITY_ATTRIBUTES structure when non-NULL. Set nLength to sizeof(SECURITY_ATTRIBUTES); lpSecurityDescriptor may supply a security descriptor, and bInheritHandle controls inheritance of the returned handle. The template handle is optional and is commonly NULL.

## Usage example

The following C++ example demonstrates a basic call pattern. Review the return value and API-specific error contract before adapting it.

```cpp
#include <Windows.h>
#include <iostream>

int main() {
    HANDLE file = CreateFileW(L"example.txt", GENERIC_WRITE, 0, nullptr,
        CREATE_ALWAYS, FILE_ATTRIBUTE_NORMAL, nullptr);
    if (file == INVALID_HANDLE_VALUE) {
        std::cerr << "CreateFileW failed: " << GetLastError() << '\n';
        return 1;
    }
    CloseHandle(file);
    return 0;
}
```

## Notes and behaviour

The desired access, share mode and creation disposition jointly determine the open behaviour. INVALID_HANDLE_VALUE indicates failure.

## Official documentation

[Microsoft Learn — CreateFileW](https://learn.microsoft.com/windows/win32/api/fileapi/nf-fileapi-createfilew)
