export const containers = [
    { id:'Container1', destino:'EE.UU', estado:'En Ruta', sensor:'Online', llegada:'25/10/25', producto:'Cerezas' },
    { id:'Container2', destino:'México', estado:'Entregado', sensor:'Offline', llegada:'28/09/25', producto:'Arándanos' },
    { id:'Container3', destino:'EE.UU', estado:'En Ruta', sensor:'Online', llegada:'10/10/25', producto:'Manzanas' },
    { id:'Container4', destino:'China', estado:'En Ruta', sensor:'Online', llegada:'14/10/25', producto:'Cerezas' },
    { id:'Container5', destino:'Canadá', estado:'Entregado', sensor:'Offline', llegada:'05/09/25', producto:'Arándanos' },
]

// series de 24 puntos (mock) para ContainerDetail
const mkSeries = (base, amp=1, noise=0.1) => Array.from({length: 24}, (_,i)=>({ t:`${String(i).padStart(2,'0')}:00`, value: +(base + Math.sin(i/3)*amp + (Math.random()-0.5)*noise).toFixed(2) }))

export const seriesByContainer = {
    Container1: {
        temperatura: mkSeries(1.3, 0.2), // °C
        humedad: mkSeries(86, 2), // %
        o2: mkSeries(20.5, 0.2), // %
        etileno: mkSeries(0.4, 0.1), // ppm
        door: { count: 3, totalMinutes: 18 }, // aperturas
        power: { ac: true, disconnects: 2, totalMinutes: 45 }, // energía
    },
    Container2: {
        temperatura: mkSeries(1.1, 0.1),
        humedad: mkSeries(88, 1.5),
        o2: mkSeries(20.7, 0.15),
        etileno: mkSeries(0.3, 0.05),
        door: { count: 1, totalMinutes: 5 },
        power: { ac: false, disconnects: 4, totalMinutes: 130 },
    },
    Container3: {
        temperatura: mkSeries(0.9, 0.25),
        humedad: mkSeries(84, 3),
        o2: mkSeries(20.6, 0.1),
        etileno: mkSeries(0.5, 0.1),
        door: { count: 2, totalMinutes: 15 },
        power: { ac: true, disconnects: 1, totalMinutes: 20 },
    },
    Container4: {
        temperatura: mkSeries(1.5, 0.3),
        humedad: mkSeries(89, 1.8),
        o2: mkSeries(20.3, 0.25),
        etileno: mkSeries(0.35, 0.05),
        door: { count: 4, totalMinutes: 40 },
        power: { ac: true, disconnects: 0, totalMinutes: 0 },
    },
    Container5: {
        temperatura: mkSeries(2.0, 0.5),
        humedad: mkSeries(80, 4),
        o2: mkSeries(20.9, 0.3),
        etileno: mkSeries(0.2, 0.08),
        door: { count: 0, totalMinutes: 0 },
        power: { ac: false, disconnects: 3, totalMinutes: 90 },
    },
}

export const tempSeries = mkSeries(1.2, 0.2)
export const humSeries = mkSeries(86, 2)