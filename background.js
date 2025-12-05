// Background script for the Chrome extension
// This file handles background tasks and extension lifecycle

chrome.runtime.onInstalled.addListener(function(details) {
    if (details.reason === 'install') {
        // Set default search engine on first install
        chrome.storage.sync.set({
            selectedSearchEngine: 'duckduckgo'
        });
        
        console.log('Chrome My Tab extension installed successfully!');
    }
});

// Handle extension updates
chrome.runtime.onStartup.addListener(function() {
    console.log('Chrome My Tab extension started');
});

// Optional: Handle keyboard shortcuts
chrome.commands.onCommand.addListener(function(command) {
    if (command === 'focus-search') {
        // This would focus the search input if the new tab is active
        chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
            if (tabs[0] && tabs[0].url.includes('chrome://newtab/')) {
                chrome.tabs.sendMessage(tabs[0].id, {action: 'focus-search'});
            }
        });
    }
});
