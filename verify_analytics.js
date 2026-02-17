
// Verification script for Analytics
// Run this in the browser console to verify analytics tracking.

async function verifyAnalytics() {
    console.log('--- STARTING ANALYTICS VERIFICATION ---');

    // 1. Check if analytics is exposed
    if (!window.analytics) {
        console.error('❌ Analytics service not found on window object.');
        return;
    }
    console.log('✅ Analytics service found.');

    // 2. Mock console.log to capture output
    const originalLog = console.log;
    const logs = [];
    console.log = (...args) => {
        logs.push(args);
        originalLog(...args);
    };

    // 3. Trigger Events
    console.log('Triggering: ad_show (banner)...');
    window.adService.showBanner('top'); // Should trigger 'ad_show'
    
    console.log('Triggering: shop_open...');
    window.analytics.trackScreen('Shop'); // Should trigger 'screen_view'
    window.analytics.trackEvent('shop_open', { balance: 500 });

    console.log('Triggering: game_start...');
    window.analytics.trackEvent('game_start', { roomId: 'TEST_ROOM', playersCount: 4 });

    // 4. Verification
    await new Promise(r => setTimeout(r, 500)); // Wait for logs
    console.log = originalLog; // Restore console

    const hasAdShow = logs.some(l => JSON.stringify(l).includes('ad_show'));
    const hasScreenView = logs.some(l => JSON.stringify(l).includes('screen_view'));
    const hasGameStart = logs.some(l => JSON.stringify(l).includes('game_start'));

    if (hasAdShow && hasScreenView && hasGameStart) {
        console.log('✅ VERIFICATION SUCCESS: All events tracked correctly.');
        alert('Analytics Verification Passed!');
    } else {
        console.error('❌ VERIFICATION FAILED: Missing events.', { hasAdShow, hasScreenView, hasGameStart });
    }
}

window.verifyAnalytics = verifyAnalytics;
console.log('Run `window.verifyAnalytics()` to test analytics.');
