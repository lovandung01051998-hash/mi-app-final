
// Ensure the store is available globally for testing
import { useAdStore } from './src/store/adStore.ts';
import { adService } from './src/services/ads.ts';

// Helper to wait
const wait = (ms) => new Promise(r => setTimeout(r, ms));

async function verifyAds() {
    console.log('--- STARTING AD SYSTEM VERIFICATION ---');

    console.log('1. Texting Banner Ad (Bottom)...');
    adService.showBanner('bottom');
    await wait(2000);
    
    console.log('1b. Testing Banner Ad (Top)...');
    adService.showBanner('top');
    await wait(2000);
    
    console.log('1c. Hiding Banner...');
    adService.hideBanner();
    await wait(1000);

    console.log('2. Testing Interstitial Ad...');
    adService.showInterstitial();
    // In a real test we would click close, here we just wait
    // wait(6000); 
    
    console.log('3. Testing Rewarded Ad...');
    // adService.showRewarded(() => console.log('REWARD CLAIMED!'));

    console.log('--- VERIFICATION SCRIPT LOADED ---');
    console.log('Run `window.verifyAds()` to test manually if needed.');
}

// Expose to window for manual testing in browser console
window.verifyAds = verifyAds;
window.adService = adService;
window.useAdStore = useAdStore;
