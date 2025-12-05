// Search engines configuration
const SEARCH_ENGINES = {
    duckduckgo: {
        name: 'DuckDuckGo',
        url: 'https://duckduckgo.com/?q='
    },
    google: {
        name: 'Google',
        url: 'https://www.google.com/search?q='
    },
    bing: {
        name: 'Bing',
        url: 'https://www.bing.com/search?q='
    },
    yahoo: {
        name: 'Yahoo',
        url: 'https://search.yahoo.com/search?p='
    }
};

// DOM elements
let searchInput;
let searchButton;
let searchEngineSelect;
let sitesGrid;

// Initialize the new tab page
document.addEventListener('DOMContentLoaded', function() {
    initializeElements();
    loadSettings();
    setupEventListeners();
    loadRecentSites();
});

function initializeElements() {
    searchInput = document.getElementById('search-input');
    searchButton = document.getElementById('search-button');
    searchEngineSelect = document.getElementById('search-engine');
    sitesGrid = document.getElementById('sites-grid');
}

function loadSettings() {
    // Load saved search engine preference
    chrome.storage.sync.get(['selectedSearchEngine'], function(result) {
        if (result.selectedSearchEngine) {
            searchEngineSelect.value = result.selectedSearchEngine;
        } else {
            searchEngineSelect.value = 'duckduckgo'; // Default
        }
    });
}

function setupEventListeners() {
    // Search functionality
    searchButton.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    // Save search engine preference
    searchEngineSelect.addEventListener('change', function() {
        chrome.storage.sync.set({ selectedSearchEngine: this.value });
    });

    // Focus search input on page load
    searchInput.focus();
}

function performSearch() {
    const query = searchInput.value.trim();
    if (query) {
        const selectedEngine = searchEngineSelect.value;
        const searchUrl = SEARCH_ENGINES[selectedEngine].url + encodeURIComponent(query);
        window.location.href = searchUrl;
    }
}

function loadRecentSites() {
    // Show loading state
    sitesGrid.innerHTML = '<div class="loading">Loading your favorite sites...</div>';

    // Query Chrome history for most visited sites
    chrome.history.search({
        text: '',
        maxResults: 50,
        startTime: Date.now() - (30 * 24 * 60 * 60 * 1000) // Last 30 days
    }, function(historyItems) {
        // Process and filter the results
        const processedSites = processHistoryItems(historyItems);
        displaySites(processedSites.slice(0, 30)); // Show up to 30 sites (6x5 grid)
    });
}

function processHistoryItems(historyItems) {
    // Group by domain and count visits
    const domainStats = {};
    
    historyItems.forEach(item => {
        try {
            const url = new URL(item.url);
            const domain = url.hostname.replace('www.', '');
            
            // Skip certain domains
            if (shouldSkipDomain(domain)) {
                return;
            }

            if (!domainStats[domain]) {
                domainStats[domain] = {
                    domain: domain,
                    url: item.url,
                    title: item.title || domain,
                    visitCount: 0,
                    lastVisitTime: 0
                };
            }
            
            domainStats[domain].visitCount += item.visitCount || 1;
            if (item.lastVisitTime > domainStats[domain].lastVisitTime) {
                domainStats[domain].lastVisitTime = item.lastVisitTime;
                domainStats[domain].url = item.url;
                domainStats[domain].title = item.title || domain;
            }
        } catch (e) {
            // Skip invalid URLs
        }
    });

    // Convert to array and sort by visit count
    return Object.values(domainStats)
        .sort((a, b) => b.visitCount - a.visitCount);
}

function shouldSkipDomain(domain) {
    const skipList = [
        'chrome-extension',
        'chrome',
        'localhost',
        '127.0.0.1',
        'chrome-search',
        'newtab'
    ];
    
    return skipList.some(skip => domain.includes(skip));
}

function displaySites(sites) {
    sitesGrid.innerHTML = '';
    
    sites.forEach((site, index) => {
        const siteElement = createSiteElement(site, index);
        sitesGrid.appendChild(siteElement);
    });

    // If we have fewer than 30 sites, add some popular defaults
    if (sites.length < 30) {
        addDefaultSites(sites.length);
    }
}

function loadFavicon(iconElement, site) {
    const favicon = document.createElement('img');
    favicon.alt = site.domain;
    favicon.style.width = '100%';
    favicon.style.height = '100%';
    favicon.style.borderRadius = '6px';
    favicon.style.objectFit = 'contain';
    favicon.style.background = 'transparent';
    
    // Try different favicon sources in order of reliability
    const faviconSources = [
        `https://www.google.com/s2/favicons?domain=${site.domain}&sz=32`,
        `https://favicon.yandex.net/favicon/${site.domain}`,
        `https://${site.domain}/favicon.ico`,
        `https://www.${site.domain}/favicon.ico`
    ];
    
    let currentSourceIndex = 0;
    let hasLoaded = false;
    
    const tryNextFavicon = () => {
        if (hasLoaded) return;
        
        if (currentSourceIndex < faviconSources.length) {
            favicon.src = faviconSources[currentSourceIndex];
            currentSourceIndex++;
        } else {
            // All favicon sources failed, show domain initial
            showFallbackIcon(iconElement, site);
        }
    };
    
    favicon.onerror = () => {
        setTimeout(tryNextFavicon, 100); // Small delay before trying next source
    };
    
    favicon.onload = function() {
        if (!hasLoaded && this.naturalWidth > 0 && this.naturalHeight > 0) {
            hasLoaded = true;
            iconElement.innerHTML = '';
            iconElement.appendChild(favicon);
        } else {
            tryNextFavicon();
        }
    };
    
    // Start trying to load favicon
    tryNextFavicon();
    
    // Fallback timeout in case all sources are slow
    setTimeout(() => {
        if (!hasLoaded) {
            showFallbackIcon(iconElement, site);
        }
    }, 3000);
}

function showFallbackIcon(iconElement, site) {
    iconElement.innerHTML = `<span style="color: white; font-weight: bold; font-size: 14px;">${site.domain.charAt(0).toUpperCase()}</span>`;
}

function createSiteElement(site, index) {
    const siteItem = document.createElement('a');
    siteItem.className = 'site-item animated';
    siteItem.href = site.url;
    siteItem.style.animationDelay = `${index * 0.05}s`;
    
    const siteIcon = document.createElement('div');
    siteIcon.className = 'site-icon';
    
    // Load favicon with fallback methods
    loadFavicon(siteIcon, site);
    
    const siteName = document.createElement('div');
    siteName.className = 'site-name';
    siteName.textContent = site.domain;
    
    siteItem.appendChild(siteIcon);
    siteItem.appendChild(siteName);
    
    return siteItem;
}

function addDefaultSites(currentCount) {
    const defaultSites = [
        { domain: 'github.com', url: 'https://github.com' },
        { domain: 'stackoverflow.com', url: 'https://stackoverflow.com' },
        { domain: 'youtube.com', url: 'https://youtube.com' },
        { domain: 'reddit.com', url: 'https://reddit.com' },
        { domain: 'twitter.com', url: 'https://twitter.com' },
        { domain: 'linkedin.com', url: 'https://linkedin.com' },
        { domain: 'netflix.com', url: 'https://netflix.com' },
        { domain: 'amazon.com', url: 'https://amazon.com' },
        { domain: 'facebook.com', url: 'https://facebook.com' },
        { domain: 'instagram.com', url: 'https://instagram.com' }
    ];
    
    const remainingSlots = 30 - currentCount;
    const sitesToAdd = defaultSites.slice(0, remainingSlots);
    
    sitesToAdd.forEach((site, index) => {
        const siteElement = createSiteElement(site, currentCount + index);
        sitesGrid.appendChild(siteElement);
    });
}

// Handle keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Focus search input when typing (if not already focused)
    if (e.target !== searchInput && !e.ctrlKey && !e.metaKey && !e.altKey) {
        if (e.key.length === 1 || e.key === 'Backspace') {
            searchInput.focus();
            if (e.key !== 'Backspace') {
                searchInput.value = e.key;
            }
        }
    }
    
    // Escape to clear search
    if (e.key === 'Escape') {
        searchInput.value = '';
        searchInput.blur();
    }
});
