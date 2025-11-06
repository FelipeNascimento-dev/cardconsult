const form = document.getElementById('demoForm');
const inputs = {
    nome: document.getElementById('nome'),
    cpf: document.getElementById('cpf'),
    cardNumber: document.getElementById('cardNumber'),
    validade: document.getElementById('validade'),
    cvv: document.getElementById('cvv'),
    email: document.getElementById('email'),
    telefone: document.getElementById('telefone'),
    bandeira: document.getElementById('bandeira')
};
const resultBox = document.getElementById('resultBox');
const resultTitle = document.getElementById('resultTitle');
const resultMsg = document.getElementById('resultMsg');
const btnLimpar = document.getElementById('btnLimpar');

function maskCard(v) { return v.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim().slice(0, 19); }
function maskCPF(v) { const d = v.replace(/\D/g, '').slice(0, 11); return d.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4'); }
function maskValidade(v) { const d = v.replace(/\D/g, '').slice(0, 4); return d.replace(/(\d{2})(\d{1,2})?/, '$1/$2'); }
function maskTelefone(v) { const d = v.replace(/\D/g, '').slice(0, 11); return d.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3'); }

inputs.cardNumber.addEventListener('input', e => e.target.value = maskCard(e.target.value));
inputs.cpf.addEventListener('input', e => e.target.value = maskCPF(e.target.value));
inputs.validade.addEventListener('input', e => e.target.value = maskValidade(e.target.value));
inputs.telefone.addEventListener('input', e => e.target.value = maskTelefone(e.target.value));

function limparCampos() {
    Object.values(inputs).forEach(i => { i.value = ''; });
    inputs.bandeira.selectedIndex = 0;
    inputs.nome.focus();
}

form.addEventListener('submit', e => {
    e.preventDefault();

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    resultBox.style.display = 'flex';
    resultTitle.textContent = 'Cartão nunca foi clonado';
    resultMsg.textContent = 'Nenhum registro encontrado nesta simulação.';
    limparCampos();
    resultBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

btnLimpar.addEventListener('click', e => {
    e.preventDefault();
    limparCampos();
    resultBox.style.display = 'none';
});