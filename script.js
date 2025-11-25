const connectButton = document.getElementById('connectButton');
const accountInfo = document.getElementById('accountInfo');

// Проверяем, установлен ли MetaMask
if (typeof window.ethereum !== 'undefined') {
    console.log('MetaMask установлен!');

    connectButton.addEventListener('click', async () => {
        try {
            // Запрашиваем подключение аккаунтов
            await window.ethereum.request({ method: 'eth_requestAccounts' });
            
            // Создаем провайдер и подписывающего (signer) ПОСЛЕ подключения
            const provider = new ethers.providers.Web3Provider(window.ethereum);
            const signer = provider.getSigner();
            const address = await signer.getAddress();
            const balance = await provider.getBalance(address);

            // Выводим информацию на страницу
            accountInfo.innerHTML = `
                <p><strong>Адрес кошелька:</strong> ${address}</p>
                <p><strong>Баланс (в Wei):</strong> ${balance.toString()}</p>
                <p><strong>Баланс (в Ether):</strong> ${ethers.utils.formatEther(balance)} ETH</p>
            `;
        } catch (error) {
            console.error("Ошибка при подключении:", error);
            accountInfo.innerHTML = `<p>Ошибка: ${error.message}</p>`;
        }
    });
} else {
    // Если MetaMask не установлен
    accountInfo.innerHTML = '<p>Пожалуйста, установите <a href="https://metamask.io/">MetaMask</a>.</p>';
}