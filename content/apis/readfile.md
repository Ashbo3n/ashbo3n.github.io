---
id: "ReadFile"
name: "ReadFile"
category: "file"
description: "Reads data from a file or input/output device beginning at the current file position."
docs: "https://learn.microsoft.com/windows/win32/api/fileapi/nf-fileapi-readfile"
---

## Function prototype

```cpp
BOOL ReadFile(
    HANDLE hFile,
    LPVOID lpBuffer,
    DWORD nNumberOfBytesToRead,
    LPDWORD lpNumberOfBytesRead,
    LPOVERLAPPED lpOverlapped
);
```

## Arguments

| Type | Parameter | Description |
| --- | --- | --- |
| `HANDLE` | `hFile` | Handle to the file or I/O device. |
| `LPVOID` | `lpBuffer` | Pointer to the structure or data buffer that receives API output. |
| `DWORD` | `nNumberOfBytesToRead` | Maximum number of bytes requested by the read operation. |
| `LPDWORD` | `lpNumberOfBytesRead` | Optional output pointer that receives the number of bytes actually read. |
| `LPOVERLAPPED` | `lpOverlapped` | Optional OVERLAPPED structure for an operation using overlapped I/O. |

## Structures and related types

When using overlapped I/O, lpOverlapped points to an OVERLAPPED structure whose lifetime must extend until the operation completes. For synchronous handles, pass NULL as shown in the example.

## Usage example

The following C++ example demonstrates a basic call pattern. Review the return value and API-specific error contract before adapting it.

```cpp
#include <Windows.h>
#include <iostream>

int main() {
    HANDLE file = CreateFileW(L"example.txt", GENERIC_READ,
        FILE_SHARE_READ, nullptr, OPEN_EXISTING, FILE_ATTRIBUTE_NORMAL, nullptr);
    if (file == INVALID_HANDLE_VALUE) return 1;

    char buffer[256]{};
    DWORD bytesRead = 0;
    if (!ReadFile(file, buffer, sizeof(buffer) - 1, &bytesRead, nullptr)) {
        std::cerr << "ReadFile failed: " << GetLastError() << '\n';
    } else {
        std::cout.write(buffer, bytesRead);
    }
    CloseHandle(file);
    return 0;
}
```

## Notes and behaviour

For synchronous I/O, lpOverlapped is normally NULL. Check the bytes-read value; a successful call can read fewer bytes than requested.

## Official documentation

[Microsoft Learn — ReadFile](https://learn.microsoft.com/windows/win32/api/fileapi/nf-fileapi-readfile)
