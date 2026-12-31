// Parse the large JSON document off the UI thread. Small messages also keep
// structured cloning of one complete question bank off the main event loop.
self.onmessage = async ({ data }) => {
    try {
        const bank = await new Response(data).json();
        if (Array.isArray(bank?.questions)) {
            const rows = bank.questions;
            for (let i = 0; i < rows.length; i += 128) {
                self.postMessage({ rows: rows.slice(i, i + 128) });
            }
            bank.questions = [];
        }
        self.postMessage({ bank });
    }
    catch {
        self.postMessage({ invalid: true });
    }
};

