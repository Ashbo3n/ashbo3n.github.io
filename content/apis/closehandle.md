---
id: "CloseHandle"
name: "CloseHandle"
category: "process"
description: "Closes an open object handle, releasing the handle reference held by the calling process."
docs: "https://learn.microsoft.com/windows/win32/api/handleapi/nf-handleapi-closehandle"
---

## Function prototype

```cpp
BOOL CloseHandle(
    HANDLE hObject
);
```

## Arguments

| Type | Parameter | Description |
| --- | --- | --- |
| `HANDLE` | `hObject` | Handle to the kernel object to close. |

## Structures and related types

This prototype does not expose a dedicated application-defined structure parameter. Its handles, pointer types, flags and callback types are still part of the API contract. Verify required access rights, pointer validity, buffer sizing and object lifetime against the Microsoft documentation.

## Usage example

The following C++ example demonstrates a basic call pattern. Review the return value and API-specific error contract before adapting it.

```cpp
#include <Windows.h>
#include <iostream>

int main() {
    HANDLE eventHandle = CreateEventW(nullptr, FALSE, FALSE, nullptr);
    if (eventHandle == nullptr) {
        std::cerr << "CreateEventW failed: " << GetLastError() << '\n';
        return 1;
    }

    if (!CloseHandle(eventHandle)) {
        std::cerr << "CloseHandle failed: " << GetLastError() << '\n';
        return 1;
    }
    return 0;
}
```

## Notes and behaviour

Do not use a handle after it has been closed. The function applies to many kernel objects, not only process handles.

## Official documentation

[Microsoft Learn — CloseHandle](https://learn.microsoft.com/windows/win32/api/handleapi/nf-handleapi-closehandle)
