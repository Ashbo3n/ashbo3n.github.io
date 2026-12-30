---
id: reading-the-pe-header
title: "Reading the PE Header"
category: "FILE FORMATS / PORTABLE EXECUTABLE"
summary: "A careful walk through the DOS header, PE signature, COFF header, optional header and section table."
readTime: "9 MIN READ"
tags: ["pe"]
---

## High-level file layout

A Portable Executable begins with an MS-DOS header. The e_lfanew field identifies the file offset of the PE signature, followed by the COFF file header, the optional header and the section table.

The optional header is present in both PE32 and PE32+ images, but its layout differs. Use the optional-header magic to determine which layout is present instead of assuming the process architecture from the filename.

## File offsets and RVAs

A file offset is a position within the on-disk file. A relative virtual address is an address relative to the image base after loading. The two values are not interchangeable, and mapping between them requires section metadata.

Before interpreting an offset, validate it against the file size. Before reading a structure, verify that the entire structure fits within the available bytes. Treat all offsets from an untrusted file as input that requires bounds checking.

## Bounds-check the PE signature

This small C++ example demonstrates safe validation of the DOS header offset before reading the signature. It omits the remaining header parsing for clarity.

```cpp
#include <Windows.h>
#include <cstdint>
#include <cstring>
#include <iostream>
#include <vector>

bool hasPeSignature(const std::vector<std::uint8_t>& data) {
    if (data.size() < sizeof(IMAGE_DOS_HEADER))
        return false;

    const auto* dos = reinterpret_cast<
        const IMAGE_DOS_HEADER*>(data.data());

    if (dos->e_magic != IMAGE_DOS_SIGNATURE ||
        dos->e_lfanew < 0)
        return false;

    const auto offset = static_cast<std::size_t>(dos->e_lfanew);
    if (offset > data.size() ||
        data.size() - offset < sizeof(DWORD))
        return false;

    DWORD signature = 0;
    std::memcpy(&signature, data.data() + offset, sizeof(signature));
    return signature == IMAGE_NT_SIGNATURE;
}
```

## Validation checklist

Validate the DOS signature, e_lfanew range, PE signature, COFF header size, optional-header size and section-table bounds. Check section raw-data offsets and sizes before reading any section bytes.

A parser should reject truncated or inconsistent files cleanly. It should not rely on the file being well formed simply because it has an .exe extension.
