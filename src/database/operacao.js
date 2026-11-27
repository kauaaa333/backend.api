// P2025 vira null para o controller responder o 404 da entidade.
module.exports = async function registroOuNull(operacao) {
  try {
    return await operacao();
  } catch (erro) {
    if (erro.code === 'P2025') return null;
    throw erro;
  }
};
