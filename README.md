# Yumi Co. Radio translations

Thank you for helping to translate [Yumi Co. Radio](https://yumicoradio.net), an independent City Pop, Future Funk and Vaporwave web radio run by one person.

This repository only contains the texts of the website. You do not need to know how to code.

## Report a mistake

[Open an issue](../../issues/new/choose) and choose **Fix a translation**. Tell us the language, the text you see and the text you suggest. That is all.

## Edit a translation

You need a free GitHub account. Everything happens in your browser.

1. Open the [`lang`](lang) folder and click your language, for example `es.json`.
2. Click the pencil icon. GitHub creates your own copy automatically.
3. Change the texts, then click **Commit changes** and **Propose changes**.
4. Click **Create pull request**.

An automatic check looks for typing mistakes in the file. If it shows a red cross, open it to see which line to fix, or just leave it and we will help.

## Add a new language

1. [Open an issue](../../issues/new/choose) and choose **Add a language**, so that two people do not do the same work.
2. Open [`lang/en.json`](lang/en.json) and copy its content.
3. In the `lang` folder, choose **Add file**, then **Create new file**. Name it after the [two-letter language code](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes), for example `it.json`.
4. Paste, then translate. In the `_meta` part, write the code, name and flag of your language.
5. Create a pull request as above.

You do not have to translate everything. Delete the lines you have not translated: the website shows them in English.

## The rules

Each line has a key on the left and a text on the right:

```json
"schedule.remainingMinutes": "{{minutes}} min remaining",
```

- **Translate only the text on the right.** Never change the key on the left.
- **Keep everything between `{{` and `}}` as it is.** The website replaces it, here with a number. You can move it inside the sentence.
- **Keep tags such as `<strong>` and `</strong>`.**
- **Keep the quotes and the comma at the end of the line.** For quotation marks inside a text, use curly ones such as “ ” or « ».
- **Keep it short.** Buttons and menus have little room, especially on phones.
- **Do not translate names:** Yumi Co. Radio, Star OS 99, City Pop, Future Funk, Vaporwave.
- Use a normal hyphen (-), not a long dash.
- Please do not edit `en.json`. If an English text is wrong, open an issue.

## What happens next

Every proposal is read by a person before it goes online. It then appears on the website with the next update, so it can take some time.

If you would like to be thanked in the Credits window of the website, write the name you want us to show. By contributing, you agree that your translation can be used on Yumi Co. Radio.

No GitHub account? Use the contact form on [yumicoradio.net](https://yumicoradio.net).
