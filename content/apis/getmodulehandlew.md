---
id: "GetModuleHandleW"
name: "GetModuleHandleW"
category: "module"
description: "Retrieves a module handle for a loaded module in the calling process without incrementing its reference count."
docs: "https://learn.microsoft.com/windows/win32/api/libloaderapi/nf-libloaderapi-getmodulehandlew"
---

## Function prototype

```cpp
HMODULE GetModuleHandleW(
    LPCWSTR lpModuleName
);
```

## Arguments

| Type | Parameter | Description |
| --- | --- | --- |
| `LPCWSTR` | `lpModuleName` | Name of the already-loaded module; NULL identifies the calling executable module. |

## Structures and related types

This prototype does not expose a dedicated application-defined structure parameter. Its handles, pointer types, flags and callback types are still part of the API contract. Verify required access rights, pointer validity, buffer sizing and object lifetime against the Microsoft documentation.

## Usage example

The following C++ example demonstrates a basic call pattern. Review the return value and API-specific error contract before adapting it.

```cpp
#include <Windows.h>
#include <iostream>

int main() {
    HMODULE module = GetModuleHandleW(L"kernel32.dll");
    if (!module) {
        std::cerr << "GetModuleHandleW failed: " << GetLastError() << '\n';
        return 1;
    }
    std::cout << "Module handle: " << module << '\n';
    return 0;
}
```

## Notes and behaviour

The function does not increment the module reference count. A returned handle can become invalid if the module is unloaded.

## Official documentation

[Microsoft Learn — GetModuleHandleW](https://learn.microsoft.com/windows/win32/api/libloaderapi/nf-libloaderapi-getmodulehandlew)
