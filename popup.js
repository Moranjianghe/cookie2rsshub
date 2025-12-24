import { sites } from './sites.js';

document.addEventListener('DOMContentLoaded', async () => {
    const siteListContainer = document.getElementById('site-list');
    const generateBtn = document.getElementById('generate-btn');
    const resultContainer = document.getElementById('result-container');
    const resultTextarea = document.getElementById('result');
    const copyBtn = document.getElementById('copy-btn');

    // Clear loading message
    siteListContainer.innerHTML = '';

    const siteStates = [];

    for (const site of sites) {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'site-item';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.id = `site-${site.name}`;
        
        const label = document.createElement('label');
        label.htmlFor = `site-${site.name}`;
        
        const nameSpan = document.createElement('span');
        nameSpan.textContent = site.name;
        
        const statusSpan = document.createElement('span');
        statusSpan.className = 'site-status';

        // Check cookies
        try {
            let cookies = [];
            if (site.domains) {
                for (const domain of site.domains) {
                    const domainCookies = await chrome.cookies.getAll({ domain: domain });
                    cookies = cookies.concat(domainCookies);
                }
            } else {
                cookies = await chrome.cookies.getAll({ domain: site.domain });
            }
            
            // Deduplicate cookies if needed, but for now just passing them all is fine as formatCookie usually maps them.
            // However, for "isLoggedIn" check, we just need length > 0.

            // Simple check: if we have cookies, assume logged in or at least visited.
            // Some sites might need specific cookie checks (e.g. DedeUserID for Bilibili)
            // We can refine this in sites.js later if needed.
            
            // For Bilibili, check DedeUserID specifically to ensure login
            let isLoggedIn = cookies.length > 0;
            if (site.name === 'Bilibili') {
                isLoggedIn = cookies.some(c => c.name === 'DedeUserID');
            } else if (site.name === 'Zhihu') {
                isLoggedIn = cookies.some(c => c.name === 'z_c0');
            }

            if (isLoggedIn) {
                statusSpan.textContent = 'Ready';
                statusSpan.classList.add('status-ok');
                checkbox.checked = true;
                siteStates.push({ site, cookies, available: true });
            } else {
                statusSpan.textContent = 'Not Logged In';
                statusSpan.classList.add('status-missing');
                checkbox.disabled = true;
                itemDiv.classList.add('disabled');
                siteStates.push({ site, cookies, available: false });
            }
        } catch (e) {
            console.error(e);
            statusSpan.textContent = 'Error';
            checkbox.disabled = true;
        }

        label.appendChild(nameSpan);
        label.appendChild(statusSpan);
        itemDiv.appendChild(checkbox);
        itemDiv.appendChild(label);
        siteListContainer.appendChild(itemDiv);

        // Store reference to checkbox for generation
        siteStates[siteStates.length - 1].checkbox = checkbox;
    }

    generateBtn.addEventListener('click', () => {
        const lines = [];
        
        for (const state of siteStates) {
            if (state.available && state.checkbox.checked) {
                try {
                    const envKey = state.site.getEnvKey(state.cookies);
                    const cookieString = state.site.formatCookie(state.cookies);
                    
                    if (state.site.isMultiLine) {
                        lines.push(`# ${state.site.name}`);
                        lines.push(cookieString);
                    } else {
                        lines.push(`${envKey}=${cookieString}`);
                    }
                } catch (err) {
                    console.error(`Error processing ${state.site.name}:`, err);
                    lines.push(`# Error processing ${state.site.name}`);
                }
            }
        }

        if (lines.length === 0) {
            resultTextarea.value = "# No sites selected or available.";
        } else {
            resultTextarea.value = lines.join('\n');
        }
        
        resultContainer.classList.remove('hidden');
    });

    copyBtn.addEventListener('click', () => {
        resultTextarea.select();
        document.execCommand('copy');
        copyBtn.textContent = "Copied!";
        setTimeout(() => {
            copyBtn.textContent = "Copy to Clipboard";
        }, 2000);
    });
});
