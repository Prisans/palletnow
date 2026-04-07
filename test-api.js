import axios from 'axios';

const testApi = async () => {
    const variations = [
        { 'x-internal-call': 'true' },
        { 'X-Internal-Call': 'true' },
        { 'x-internal-call': true },
    ];

    for (const h of variations) {
        try {
            console.log("Trying headers:", h);
            const response = await axios.get('https://catalog-management-system-dev-ak3ogf6zea-uc.a.run.app/cms/products?page=1', {
                headers: h
            });
            console.log("SUCCESS!");
            console.log("Data keys:", Object.keys(response.data));
            return;
        } catch (error) {
            console.log("Failed:", error.response ? error.response.data : error.message);
        }
    }
};

testApi();
