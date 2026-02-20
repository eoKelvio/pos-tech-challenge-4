/**
 * Formata uma data para o formato dd/mm/yyyy hh:mm:ss
 * @param dateString - String de data ISO ou qualquer formato válido
 * @returns Data formatada como dd/mm/yyyy hh:mm:ss
 */
export const formatDate = (dateString: string | null | undefined): string => {
    if (!dateString) return '-';

    try {
        const date = new Date(dateString);
        
        // Verifica se a data é válida
        if (isNaN(date.getTime())) return dateString;

        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const seconds = String(date.getSeconds()).padStart(2, '0');

        return `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`;
    } catch (error) {
        return dateString;
    }
};

/**
 * Formata uma data para o formato dd/mm/yyyy (sem hora)
 * @param dateString - String de data ISO ou qualquer formato válido
 * @returns Data formatada como dd/mm/yyyy
 */
export const formatDateOnly = (dateString: string | null | undefined): string => {
    if (!dateString) return '-';

    try {
        const date = new Date(dateString);
        
        // Verifica se a data é válida
        if (isNaN(date.getTime())) return dateString;

        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();

        return `${day}/${month}/${year}`;
    } catch (error) {
        return dateString;
    }
};

/**
 * Formata uma data para o formato hh:mm:ss (apenas hora)
 * @param dateString - String de data ISO ou qualquer formato válido
 * @returns Hora formatada como hh:mm:ss
 */
export const formatTimeOnly = (dateString: string | null | undefined): string => {
    if (!dateString) return '-';

    try {
        const date = new Date(dateString);
        
        // Verifica se a data é válida
        if (isNaN(date.getTime())) return dateString;

        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const seconds = String(date.getSeconds()).padStart(2, '0');

        return `${hours}:${minutes}:${seconds}`;
    } catch (error) {
        return dateString;
    }
};
