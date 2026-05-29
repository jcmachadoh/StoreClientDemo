export class GitHubDispatchAdapter {
  // ⚠️ Asegúrate de cambiar esto por tu usuario y repo reales
  private REPO_OWNER = 'TU_USUARIO_GITHUB'; 
  private REPO_NAME = 'TU_REPOSITORIO';
  
  // El mismo token de lectura/disparos
  private TOKEN = 'TU_TOKEN_DE_SOLO_LECTURA_DE_GITHUB'; 

  async dispararEvento(evento: string, payload: any): Promise<boolean> {
    try {
      const response = await fetch(`https://api.github.com/repos/${this.REPO_OWNER}/${this.REPO_NAME}/dispatches`, {
        method: 'POST',
        headers: {
          'Accept': 'application/vnd.github.v3+json',
          'Authorization': `token ${this.TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          event_type: evento,
          client_payload: payload
        })
      });

      if (!response.ok) {
        console.error(`Error disparando evento ${evento}:`, await response.text());
        return false;
      }

      return true;
    } catch (error) {
      console.error(`Fallo de red al disparar ${evento}:`, error);
      return false;
    }
  }
}