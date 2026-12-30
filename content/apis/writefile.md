---
id: "WriteFile"
name: "WriteFile"
category: "file"
description: "Writes data to a file or I/O device beginning at the current file position."
docs: "https://learn.microsoft.com/windows/win32/api/fileapi/nf-fileapi-writefile"
---

## Function prototype

```cpp
BOOL WriteFile(
    HANDLE hFile,
    LPCVOID lpBuffer,
    DWORD nNumberOfBytesToWrite,
    LPDWORD lpNumberOfBytesWritten,
    LPOVERLAPPED lpOverlapped
);
```

## Arguments

| Type | Parameter | Description |
| --- | --- | --- |
| `HANDLE` | `hFile` | Handle to the file or I/O device. |
| `LPCVOID` | `lpBuffer` | Pointer to the structure or data buffer that receives API output. |
| `DWORD` | `nNumberOfBytesToWrite` | Number of bytes requested for the write operation. |
| `LPDWORD` | `lpNumberOfBytesWritten` | Optional output pointer that receives the number of bytes actually written. |
| `LPOVERLAPPED` | `lpOverlapped` | Optional OVERLAPPED structure for an operation using overlapped I/O. |

## Structures and related types

When using overlapped I/O, lpOverlapped points to an OVERLAPPED structure whose lifetime must extend until the operation completes. For synchronous handles, pass NULL as shown in the example.

## Usage example

The following C++ example demonstrates a basic call pattern. Review the return value and API-specific error contract before adapting it.

```cpp
#include <Windows.h>
#include <iostream>

int main() {
    HANDLE file = CreateFileW(L"example.txt", GENERIC_WRITE, 0, nullptr,
        CREATE_ALWAYS, FILE_ATTRIBUTE_NORMAL, nullptr);
    if (file == INVALID_HANDLE_VALUE) return 1;

    const char message[] = "Static Win32 API reference\r\n";
    DWORD bytesWritten = 0;
    const BOOL ok = WriteFile(file, message, sizeof(message) - 1,
        &bytesWritten, nullptr);
    if (!ok) std::cerr << "WriteFile failed: " << GetLastError() << '\n';
    CloseHandle(file);
    return ok ? 0 : 1;
}
```

## Notes and behaviour

The handle must have been opened for write access. Check the returned byte count and handle overlapped I/O according to the file handle configuration.

## Official documentation

[Microsoft Learn — WriteFile](https://learn.microsoft.com/windows/win32/api/fileapi/nf-fileapi-writefile)
