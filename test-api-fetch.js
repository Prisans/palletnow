const testApiWithFetch = async () => {
    try {
        console.log("Trying fetch...");
        const response = await fetch('https://catalog-management-system-dev-ak3ogf6zea-uc.a.run.app/cms/products?page=1', {
            headers: {
                'x-internal-call': 'true'
            }
        });
        const data = await response.json();
        console.log("Status:", response.status);
        console.log("Data:", data);
    } catch (error) {
        console.log("Failed:", error.message);
    }
};

testApiWithFetch();
