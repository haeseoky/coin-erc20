// 컨트랙트 주소 - 배포 후 업데이트 필요
const CONTRACT_ADDRESS = "CONTRACT_ADDRESS_PLACEHOLDER"; // TODO: 배포 후 실제 컨트랙트 주소로 변경
const CONTRACT_ABI = [
    "function name() view returns (string)",
    "function symbol() view returns (string)",
    "function decimals() view returns (uint8)",
    "function totalSupply() view returns (uint256)",
    "function balanceOf(address owner) view returns (uint256)",
    "function transfer(address to, uint256 amount) returns (bool)",
    "function mint(address to, uint256 amount)",
    "function burn(uint256 amount)",
    "function owner() view returns (address)",
    "event Transfer(address indexed from, address indexed to, uint256 value)"
];

let provider;
let signer;
let contract;
let userAccount;

// 이더리움 주소 검증 함수
function isValidEthereumAddress(address) {
    return /^0x[a-fA-F0-9]{40}$/.test(address);
}

// 양수 검증 함수
function isValidAmount(amount) {
    return !isNaN(amount) && parseFloat(amount) > 0;
}

async function connectWallet() {
    if (typeof window.ethereum !== 'undefined') {
        try {
            const accounts = await window.ethereum.request({ 
                method: 'eth_requestAccounts' 
            });
            
            provider = new ethers.providers.Web3Provider(window.ethereum);
            signer = provider.getSigner();
            userAccount = accounts[0];
            
            // 로컬 네트워크로 전환
            try {
                await window.ethereum.request({
                    method: 'wallet_switchEthereumChain',
                    params: [{ chainId: '0x539' }], // 1337 in hex
                });
            } catch (switchError) {
                // 네트워크가 없으면 추가
                if (switchError.code === 4902) {
                    await window.ethereum.request({
                        method: 'wallet_addEthereumChain',
                        params: [{
                            chainId: '0x539',
                            chainName: 'Hardhat Local',
                            nativeCurrency: {
                                name: 'ETH',
                                symbol: 'ETH',
                                decimals: 18
                            },
                            rpcUrls: ['http://127.0.0.1:8545']
                        }]
                    });
                }
            }
            
            contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
            
            await updateWalletInfo();
            await updateTokenInfo();
            
            document.getElementById('connectWallet').textContent = '연결됨';
            document.getElementById('connectWallet').disabled = true;
            document.getElementById('walletInfo').classList.remove('hidden');
            
            showStatus('지갑이 성공적으로 연결되었습니다!', 'success');
            
        } catch (error) {
            console.error('지갑 연결 실패:', error);
            showStatus('지갑 연결에 실패했습니다: ' + error.message, 'error');
        }
    } else {
        showStatus('MetaMask가 설치되지 않았습니다!', 'error');
    }
}

async function updateWalletInfo() {
    if (!provider || !userAccount) return;
    
    const balance = await provider.getBalance(userAccount);
    const ethBalance = ethers.utils.formatEther(balance);
    
    document.getElementById('walletAddress').textContent = userAccount;
    document.getElementById('ethBalance').textContent = parseFloat(ethBalance).toFixed(4);
}

async function updateTokenInfo() {
    if (!contract) return;
    
    try {
        const [name, symbol, totalSupply, myBalance, owner] = await Promise.all([
            contract.name(),
            contract.symbol(),
            contract.totalSupply(),
            contract.balanceOf(userAccount),
            contract.owner()
        ]);
        
        document.getElementById('contractAddress').textContent = CONTRACT_ADDRESS;
        document.getElementById('tokenName').textContent = name;
        document.getElementById('tokenSymbol').textContent = symbol;
        document.getElementById('totalSupply').textContent = ethers.utils.formatEther(totalSupply) + ' MYC';
        document.getElementById('myBalance').textContent = ethers.utils.formatEther(myBalance) + ' MYC';
        document.getElementById('owner').textContent = owner;
        
    } catch (error) {
        console.error('토큰 정보 업데이트 실패:', error);
        showStatus('토큰 정보를 불러오는데 실패했습니다: ' + error.message, 'error');
    }
}

async function transferTokens() {
    if (!contract) {
        showStatus('먼저 지갑을 연결해주세요!', 'error');
        return;
    }
    
    const to = document.getElementById('transferTo').value;
    const amount = document.getElementById('transferAmount').value;
    
    if (!to || !amount) {
        showStatus('받는 주소와 전송할 양을 입력해주세요!', 'error');
        return;
    }
    
    if (!isValidEthereumAddress(to)) {
        showStatus('올바른 이더리움 주소를 입력해주세요!', 'error');
        return;
    }
    
    if (!isValidAmount(amount)) {
        showStatus('올바른 양수를 입력해주세요!', 'error');
        return;
    }
    
    try {
        showStatus('전송 중...', 'info');
        const amountWei = ethers.utils.parseEther(amount);
        const tx = await contract.transfer(to, amountWei);
        
        showStatus('트랜잭션 전송됨. 대기 중...', 'info');
        await tx.wait();
        
        showStatus(`${amount} MYC가 성공적으로 전송되었습니다!`, 'success');
        await updateTokenInfo();
        
        // 입력 필드 초기화
        document.getElementById('transferTo').value = '';
        document.getElementById('transferAmount').value = '';
        
    } catch (error) {
        console.error('전송 실패:', error);
        showStatus('전송에 실패했습니다: ' + error.message, 'error');
    }
}

async function mintTokens() {
    if (!contract) {
        showStatus('먼저 지갑을 연결해주세요!', 'error');
        return;
    }
    
    const to = document.getElementById('mintTo').value;
    const amount = document.getElementById('mintAmount').value;
    
    if (!to || !amount) {
        showStatus('받는 주소와 발행할 양을 입력해주세요!', 'error');
        return;
    }
    
    if (!isValidEthereumAddress(to)) {
        showStatus('올바른 이더리움 주소를 입력해주세요!', 'error');
        return;
    }
    
    if (!isValidAmount(amount)) {
        showStatus('올바른 양수를 입력해주세요!', 'error');
        return;
    }
    
    try {
        showStatus('발행 중...', 'info');
        const amountWei = ethers.utils.parseEther(amount);
        const tx = await contract.mint(to, amountWei);
        
        showStatus('트랜잭션 전송됨. 대기 중...', 'info');
        await tx.wait();
        
        showStatus(`${amount} MYC가 성공적으로 발행되었습니다!`, 'success');
        await updateTokenInfo();
        
        // 입력 필드 초기화
        document.getElementById('mintTo').value = '';
        document.getElementById('mintAmount').value = '';
        
    } catch (error) {
        console.error('발행 실패:', error);
        showStatus('발행에 실패했습니다: ' + error.message, 'error');
    }
}

async function burnTokens() {
    if (!contract) {
        showStatus('먼저 지갑을 연결해주세요!', 'error');
        return;
    }
    
    const amount = document.getElementById('burnAmount').value;
    
    if (!amount) {
        showStatus('소각할 양을 입력해주세요!', 'error');
        return;
    }
    
    if (!isValidAmount(amount)) {
        showStatus('올바른 양수를 입력해주세요!', 'error');
        return;
    }
    
    try {
        showStatus('소각 중...', 'info');
        const amountWei = ethers.utils.parseEther(amount);
        const tx = await contract.burn(amountWei);
        
        showStatus('트랜잭션 전송됨. 대기 중...', 'info');
        await tx.wait();
        
        showStatus(`${amount} MYC가 성공적으로 소각되었습니다!`, 'success');
        await updateTokenInfo();
        
        // 입력 필드 초기화
        document.getElementById('burnAmount').value = '';
        
    } catch (error) {
        console.error('소각 실패:', error);
        showStatus('소각에 실패했습니다: ' + error.message, 'error');
    }
}

async function checkBalance() {
    if (!contract) {
        showStatus('먼저 지갑을 연결해주세요!', 'error');
        return;
    }
    
    const address = document.getElementById('balanceAddress').value;
    
    if (!address) {
        showStatus('조회할 주소를 입력해주세요!', 'error');
        return;
    }
    
    if (!isValidEthereumAddress(address)) {
        showStatus('올바른 이더리움 주소를 입력해주세요!', 'error');
        return;
    }
    
    try {
        const balance = await contract.balanceOf(address);
        const formattedBalance = ethers.utils.formatEther(balance);
        
        document.getElementById('balanceValue').textContent = 
            `주소 ${address}의 잔액: ${formattedBalance} MYC`;
        document.getElementById('balanceResult').classList.remove('hidden');
        
    } catch (error) {
        console.error('잔액 조회 실패:', error);
        showStatus('잔액 조회에 실패했습니다: ' + error.message, 'error');
    }
}

function showStatus(message, type) {
    const statusElement = document.getElementById('status');
    statusElement.textContent = message;
    statusElement.className = `status ${type}`;
    statusElement.classList.remove('hidden');
    
    // 3초 후 자동으로 숨기기 (에러가 아닌 경우)
    if (type !== 'error') {
        setTimeout(() => {
            statusElement.classList.add('hidden');
        }, 3000);
    }
}

// 이벤트 리스너
document.getElementById('connectWallet').addEventListener('click', connectWallet);

// 계정 변경 감지
if (typeof window.ethereum !== 'undefined') {
    window.ethereum.on('accountsChanged', function (accounts) {
        if (accounts.length === 0) {
            // 연결 해제됨
            location.reload();
        } else {
            // 계정 변경됨
            userAccount = accounts[0];
            updateWalletInfo();
            updateTokenInfo();
        }
    });
    
    window.ethereum.on('chainChanged', function (chainId) {
        // 네트워크 변경됨
        location.reload();
    });
}

// 페이지 로드 시 자동 연결 시도
window.addEventListener('load', async () => {
    if (typeof window.ethereum !== 'undefined') {
        const accounts = await window.ethereum.request({ method: 'eth_accounts' });
        if (accounts.length > 0) {
            connectWallet();
        }
    }
});