# ClearRead

اقرأ على راحتك — كبّر النص، غيّر التباين، وركّز على فقرة واحدة في كل مرة.

![Arabic interface](preview.png)

## Run

Download the repository and open `index.html` in a modern browser. No install, server, external library or account is necessary. Use **مسح البيانات** to clear the initial demonstration, or **تحميل المثال** to restore it. Print the results or save a PDF with your browser.

## Reading controls

Paste plain text, splitting paragraphs with line breaks. Adjust text size from 18 to 52 pixels, select one of three contrast themes and navigate paragraph by paragraph. Each block detects its writing direction. Word counts are whitespace-based. Print uses the current view, so select full text to print everything.

## Privacy and storage

The app uses a project-specific localStorage key. It has no backend or analytics. Storage is browser-specific, can be cleared and is not encrypted. Avoid sensitive data on shared devices. The hosted edition and downloaded copies may have separate storage.

## Tests

Use Python 3.10+ and Playwright. Run the following in the project folder.

```sh
python -m pip install playwright
python -m playwright install chromium
python test_app.py
```

Set CHROMIUM to an existing Chromium executable if needed. The tests run on a local file and include a narrow viewport and persistence checks.

[Hosted edition](https://mhmdeleikish.github.io/StudentShelf/ClearRead.html)
