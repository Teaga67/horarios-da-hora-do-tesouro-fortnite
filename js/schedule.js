(function (global) {
    'use strict';

    var OFFSET_MS = -4 * 60 * 60 * 1000; // America/Manaus (UTC-4), sem horário de verão
    var MESES_PT = [
        'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
        'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'
    ];

    function pad2(n) {
        return n < 10 ? '0' + n : String(n);
    }

    function getParintinsParts(date) {
        var d = new Date(date.getTime() + OFFSET_MS);
        return {
            year: d.getUTCFullYear(),
            month: d.getUTCMonth(),
            date: d.getUTCDate(),
            day: d.getUTCDay()
        };
    }

    // Edição Final — Caçadores de Tesouro (Golden Week + Out of Time)
    // Sábado, 5 de dezembro de 2026 (horários convertidos para Parintins, AMT UTC-4)
    var EVENTO_FINAL = {
        sabado: {
            year: 2026,
            month: 11,
            date: 5,
            iso: '2026-12-05',
            ddmm: '05/12',
            dataExtenso: '5 de dezembro de 2026'
        },
        marcos: {
            loginInicio: new Date(Date.UTC(2026, 11, 5, 14, 0, 0)),       // 05/12 10:00 AMT (9:00 AM ET)
            horaTesouroInicio: new Date(Date.UTC(2026, 11, 5, 16, 20, 0)), // 05/12 12:20 AMT (11:20 AM ET)
            horaTesouroFim: new Date(Date.UTC(2026, 11, 5, 18, 20, 0)),    // 05/12 14:20 AMT (1:20 PM ET)
            portasOutOfTime: new Date(Date.UTC(2026, 11, 5, 18, 20, 0)),   // 05/12 14:20 AMT (1:20 PM ET)
            eventoOutOfTime: new Date(Date.UTC(2026, 11, 5, 19, 0, 0)),    // 05/12 15:00 AMT (2:00 PM ET)
            fimTemporada: new Date(Date.UTC(2026, 11, 5, 21, 0, 0)),       // 05/12 17:00 AMT (4:00 PM ET)
            twitchDropsFim: new Date(Date.UTC(2026, 11, 7, 14, 0, 0)),     // 07/12 10:00 AMT (9:00 AM ET)
            prazoToken: new Date(Date.UTC(2026, 11, 16, 0, 0, 0))          // 15/12 20:00 AMT (7:00 PM ET)
        },
        sessoes: [
            {
                id: 'session1',
                keyPrefix: '2026-12-05_final_treasure',
                tipo: 'treasure',
                nome: 'Última Hora do Tesouro',
                rotuloEspera: 'Última Hora do Tesouro em',
                rotuloAoVivo: 'Hora do Tesouro Final ao vivo · termina em',
                rotuloObsEspera: 'Hora do Tesouro 10× em',
                rotuloObsAoVivo: 'Hora do Tesouro 10× ao vivo',
                inicio: new Date(Date.UTC(2026, 11, 5, 16, 20, 0)), // 12:20 UTC-4
                fim: new Date(Date.UTC(2026, 11, 5, 18, 20, 0)),    // 14:20 UTC-4
                rotuloInicio: '12:20',
                rotuloFim: '14:20',
                dataInicio: '05/12',
                dataFim: '05/12'
            },
            {
                id: 'session2',
                keyPrefix: '2026-12-05_out_of_time_doors',
                tipo: 'doors',
                nome: 'Portas abertas — Out of Time',
                rotuloEspera: 'Portas do evento Out of Time em',
                rotuloAoVivo: 'Portas abertas · Out of Time começa em',
                rotuloObsEspera: 'Out of Time em',
                rotuloObsAoVivo: 'Portas abertas · Show em',
                inicio: new Date(Date.UTC(2026, 11, 5, 18, 20, 0)), // 14:20 UTC-4
                fim: new Date(Date.UTC(2026, 11, 5, 19, 0, 0)),     // 15:00 UTC-4
                rotuloInicio: '14:20',
                rotuloFim: '15:00',
                dataInicio: '05/12',
                dataFim: '05/12'
            },
            {
                id: 'session2',
                keyPrefix: '2026-12-05_out_of_time_live',
                tipo: 'finale',
                nome: 'Evento Ao Vivo — Out of Time',
                rotuloEspera: 'Evento Out of Time em',
                rotuloAoVivo: 'Out of Time ao vivo · fim da temporada em',
                rotuloObsEspera: 'Out of Time em',
                rotuloObsAoVivo: 'Out of Time ao vivo',
                inicio: new Date(Date.UTC(2026, 11, 5, 19, 0, 0)),  // 15:00 UTC-4
                fim: new Date(Date.UTC(2026, 11, 5, 21, 0, 0)),     // 17:00 UTC-4
                rotuloInicio: '15:00',
                rotuloFim: '17:00',
                dataInicio: '05/12',
                dataFim: '05/12'
            }
        ]
    };

    function getEventoFinal(agora) {
        var ref = agora instanceof Date ? agora : new Date();
        var p = getParintinsParts(ref);
        var sab = EVENTO_FINAL.sabado;
        var isHoje = p.year === sab.year && p.month === sab.month && p.date === sab.date;

        return {
            sabado: {
                year: sab.year,
                month: sab.month,
                date: sab.date,
                iso: sab.iso,
                ddmm: sab.ddmm,
                dataExtenso: sab.dataExtenso,
                isHoje: isHoje
            },
            marcos: EVENTO_FINAL.marcos,
            sessoes: EVENTO_FINAL.sessoes
        };
    }

    global.BauSchedule = {
        OFFSET_MS: OFFSET_MS,
        MESES_PT: MESES_PT,
        pad2: pad2,
        getParintinsParts: getParintinsParts,
        getEventoFinal: getEventoFinal,
        getSessoesDaSemana: getEventoFinal
    };
})(window);
