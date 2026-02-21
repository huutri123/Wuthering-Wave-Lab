# Wuthering-Wave-Lab

**Steps to push to github**
- For first-timers
  + `git init`
  + `git remote add origin https://github.com/huutri123/Wuthering-Wave-Lab.git`
  + `git branch -m main`
- For everyone
  + `git status` (to check for changes to files and verify which files have been added)
  + `git add <name file>` or <`.` for add all file>
  + `git commit -m "<syntax>"` (_<syntax>_: `<date-time> || <number of editable files> || Create: <name files>; Remove: <name files>; Edit: <name files>` )
  + Example: `git commit -m "12/12/2012 - 12:00 || 4 file || Create: index.html, main.js; Remove: base.css; Edit: style.css"`
  + `git push origin main`
  + if prompted to enter a **username** and **password**:
    * **username**: enter your username
    * **password**: enter your token
    * **Why do you have use Git Hub Token?** -> Because GitHub has stopped supporting password authentication since August 2021. You need use a **Personal Access Token (PAT)** instead.
    * **Steps to get Personal Access Token**:
      - **Step 1**: Login to GitHub -> Go to **Settings** (profile picture in the top right corner)
      - **Step 2**: Select **Developer settings** (at the bottom of the left hand menu)
      - **Step 3**: Choose **Personal access token** -> **Tokens (classic)**
      - **Step 4**: Click **Generate new token** -> **Generate new token (classic)**
      - **Step 5**: Infomation field:
        + **Note**: token-for-git-push (or <_anything_>)
        + **Expiration**: Choose a term (recommended: **90 days**)
        + **Scopes**: Tick select **repo** (full control)
      - **Step 6**: Click **Generate token**
      - **Step 7**: Copy token and save it (cannot review later)
        + You can save token in notepad or save in git by `git config --global credential.helper store` (Then push once, enter the token, and you don't need to enter it again the next time) or save directly to the URL (be careful) `git remote set-url origin https://TOKEN@github.com/huutri123/Whitepaper-Wave-lab.git`


