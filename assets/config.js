/*
 * Configuración de AirPods Oriente.
 * Aquí se cambian los datos de contacto y los códigos de medición.
 * Si un código está vacío (''), esa herramienta NO se carga.
 */
window.ORIENTE = {
  whatsapp: '573000784491',
  instagram: 'https://www.instagram.com/airpodsoriente/',
  tiktok: 'https://www.tiktok.com/@airpodsorientee',

  // Medición (solo se activa si el visitante acepta)
  ga4: 'G-VDD185MRR5', // Google Analytics 4
  metaPixel: '1518942577962249', // Pixel de Meta "AirPods Oriente - Web" (portfolio AirPods Oriente | Productos Apple)
  tiktokPixel: 'DC4VMF3C77U0A5LSPUUG', // Pixel de TikTok "AirPods Oriente - Web"

  envioGratisDesde: 150000,

  // Fecha de entrega en las fichas: días hábiles después del pago (sin sábados, domingos ni festivos)
  diasEntrega: 3,
  festivos: ['2026-12-25','2027-01-01','2027-01-11','2027-03-22','2027-03-25','2027-03-26','2027-05-10','2027-05-31','2027-06-07','2027-07-05','2027-07-20','2027-08-16','2027-10-18','2027-11-01','2027-11-15','2027-12-08'],

  // Temporada: los avisos y los combos desaparecen solos al pasar estas fechas (hora Colombia)
  navidadPagaHasta: '2026-12-19T23:59:59-05:00', // último pago para recibir antes de Nochebuena
  finTemporada: '2026-12-31T23:59:59-05:00'      // último día de los combos
};
