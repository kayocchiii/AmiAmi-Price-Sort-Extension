# AmiAmi-Price-Sort-Extension
Adds a button which allows for price sorting on amiami.
Listings are sortable by ascending or descending price, as well as keeping the original order provided by amiami.

Are you tired of scrolling endlessly on amiami, trying to find the best deals? Scroll no more! My handy extension solves this issue <3 

## Installation

### Chrome

1. Download this repo and unzip it.
2. Visit `chrome://extensions`
3. Enable developer mode
4. Click **Load Unpacked** and select the unzipped repo folder you just downloaded
5. Visit [amiami.com](https://www.amiami.com/) and search for whatever it is you're looking for and now you should see the sort button

> NOTE!!!! Please don't delete or move the folder after installation because this **WILL** break it.

### Tampermonkey 
1. Install [Tampermonkey](https://www.tampermonkey.net/) for your browser
2. Click the Tampermonkey icon and **Create a new script**
3. Delete any template code, paste in the file contents from `content.js`
4. **Ctrl + S** or **Cmd + S** for windows/mac respectively to save
5. Visit [amiami.com](https://www.amiami.com/) and search for whatever it is you're looking for and now you should see the sort button
> If nothing shows up, visit `chrome://extensions`, click **Details** on Tampermonkey and allow all userscripts

### Temporary in-browser installation (doesn't persist across refreshes)
1. Visit [amiami.com](https://www.amiami.com/) after searching for something
2. Press F12 or open developer tools and select the **console** tab
3. Paste in the contents of the `amiami-price-sort.js` file and press the enter key

## Limitations
- So far, this has only been tested on chrome on mac, so feedback on other platforms is appreciated
- This might work on brave, edge, or opera afaik they are similar with extensions
- Not compatible with firefox...
- This isn't really future proof-ed but i'll endeavour to update this should amiami change how their site works
- For now, it only sorts listings present on the current page visited

## Contributing
Issues + PRs are welcome if you find a bug or have ideas

## Roadmap
- ~~Working on functionality with tampermonkey + other browsers~~
- Options to sort more than one pages worth of listings at a time

## License
[MIT](LICENSE) Kayocchiii
