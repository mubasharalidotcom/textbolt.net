import BlogLayoutES from '../../../components/BlogLayoutES';
import Link from 'next/link';
import { GamingNameGrid } from '../../../components/InteractiveBlogWidgets';

export default function BlogPost() {
  const proBgmiNames = [
    '꧁༺💥₯⚔️💥༻꧂', '☠︎KILLER☠︎', '⚡𝓚𝓘𝓝𝓖⚡', '꧁VIP★PLAYER꧂',
    '『NOOB』PRO', '☬DEADLY☬', '★Vampire★', '亗SNIPER亗',
    '【ᴳᵒᵈ☠️K I N G】', '⫷ᴮᵉᵃˢᵗ★⚔️⫸', '︻デ═一 G O D', '亗 Ꭲ ɪ ᴛ ᴀ ɴ 亗',
    '꧁༒BadBoy༒꧂', '亗 S T O R M 亗', '✦ S H A D O W ✦', '☠︎D E A T H☠︎'
  ];

  const clanBgmiNames = [
    '『CLAN』BOSS', '亗SOUL亗', '꧁GODL꧂', '★MORTAL★',
    '『TX』HUNTER', '亗HYDRA亗', '【IND】LEGEND', '☬REVENGE☬',
    '『VIP』LEADER', '亗DYNAMO亗', '꧁BLIND꧂', '★ORANGUTAN★'
  ];

  const aestheticBgmiNames = [
    '✿ Q U E E N ✿', '꧁༺✿ 𝐀𝐧𝐠𝐞𝐥 ✿༻꧂', '°”Princess”°', '♡BABY_GIRL♡',
    '꧁༒P I N K_G I R L༒꧂', '🌸 S A K U R A 🌸', '★ 𝐐 𝐔 𝐄 𝐄 𝐍 ★', '✧ M O O N L I G H T ✧'
  ];

  return (
    <BlogLayoutES
      title="Nombres Estilosos para BGMI y PUBG Mobile: Ideas y Símbolos"
      description="Crea nombres y apodos para BGMI y PUBG Mobile con símbolos elegantes, fuentes modernas y caracteres especiales para destacar en tu clan."
      date="10 de Febrero de 2025"
      readTime="6 min de lectura"
      tags={['BGMI', 'PUBG Mobile', 'Gaming', 'Nombres Estilosos', 'Símbolos']}
      canonical="/es/blog/nombres-estilo-bgmi"
      currentSlug="nombres-estilo-bgmi"
      hreflangEn="/blog/bgmi-name-style-generator"
    >
      <p>
        En BGMI (Battlegrounds Mobile India) y PUBG Mobile, tu apodo es tu carta de presentación ante todo el lobby. Un <strong>nombre estiloso con símbolos y fuentes especiales</strong> impone respeto en las salas de espera, destaca en el feed de eliminaciones (kill-feed) y te hace memorable en la tabla de clasificación.
        A continuación tienes más de <strong>60 nombres listos para copiar con 1 solo clic</strong>:
      </p>

      <GamingNameGrid names={proBgmiNames} title="👑 Nombres Pro y Tryhard para BGMI y PUBG" isSpanish={true} />
      <GamingNameGrid names={clanBgmiNames} title="⚔️ Nombres para Clanes Esports (亗 / 『』 / ☬)" isSpanish={true} />
      <GamingNameGrid names={aestheticBgmiNames} title="🌸 Nombres Aesthetic y para Chicas (Queens)" isSpanish={true} />

      <div className="p-4 my-6 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl border border-emerald-200 dark:border-emerald-800">
        <strong>💡 Lo que aprenderás:</strong> Cómo crear nombres profesionales para BGMI/PUBG, los símbolos más utilizados por clanes competitivos, listas de ideas para chicos y chicas, y el límite oficial de caracteres.
      </div>

      <h2>Cómo Crear un Nombre Estiloso en 5 Pasos</h2>
      <ol className="space-y-2 my-4 list-decimal list-inside text-gray-700 dark:text-gray-300">
        <li>Abre el <Link href="/es/generador-texto-elegante" className="text-brand font-bold hover:underline">Generador de Texto Elegante</Link> de TextBolt.</li>
        <li>Escribe tu apodo base en el recuadro.</li>
        <li>Selecciona un estilo tipográfico llamativo como Gótico, Negrita o Burbuja.</li>
        <li>Añade símbolos envolventes como ꧁ ꧂, 亗, ⚔️, ♛ o ★.</li>
        <li>Copia el resultado, abre BGMI o PUBG Mobile → ve a <strong>Inventario</strong> → usa una <strong>Tarjeta de Cambio de Nombre (Rename Card)</strong> y pega tu nuevo nick.</li>
      </ol>

      <h2>Símbolos Populares para BGMI y PUBG en 2025</h2>
      <div className="overflow-x-auto my-4">
        <table className="w-full text-sm border-collapse">
          <thead><tr className="bg-gray-100 dark:bg-gray-800"><th className="border border-gray-200 dark:border-gray-700 p-2 text-left">Categoría</th><th className="border border-gray-200 dark:border-gray-700 p-2 text-left">Símbolos Copiables</th></tr></thead>
          <tbody>
            <tr className="border-b border-gray-200 dark:border-gray-700"><td className="p-2 font-bold">Corchetes y Alas</td><td className="p-2 font-mono">꧁ ꧂ 『 』 【 】 ⫷ ⫸</td></tr>
            <tr className="border-b border-gray-200 dark:border-gray-700"><td className="p-2 font-bold">Coronas y Reyes</td><td className="p-2 font-mono">♛ 👑 ♔ 亗</td></tr>
            <tr className="border-b border-gray-200 dark:border-gray-700"><td className="p-2 font-bold">Fuego y Rayos</td><td className="p-2 font-mono">🔥 ⚡ ☄ ✹</td></tr>
            <tr className="border-b border-gray-200 dark:border-gray-700"><td className="p-2 font-bold">Armas y Calaveras</td><td className="p-2 font-mono">☠ 💀 ⚔️ ︻デ═一</td></tr>
            <tr className="border-b border-gray-200 dark:border-gray-700"><td className="p-2 font-bold">Estrellas y Especiales</td><td className="p-2 font-mono">★ ✦ ✧ ༒ 乄 ツ ꕤ</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Límite Oficial de Caracteres en BGMI / PUBG</h2>
      <p>
        Tanto BGMI como PUBG Mobile establecen un límite máximo de <strong>14 caracteres</strong> en el nombre de usuario. Te recomendamos mantener tu nombre entre 8 y 12 caracteres para que se lea con claridad en dispositivos con pantallas de menor resolución.
      </p>

      <h2>Preguntas Frecuentes</h2>
      <div className="space-y-3 my-6">
        <div className="p-4 bg-gray-50 dark:bg-gray-800/60 rounded-xl border border-gray-200 dark:border-gray-700">
          <strong className="block text-gray-900 dark:text-gray-100 font-bold mb-1">¿Cómo cambio mi nombre en el juego?</strong>
          <p className="text-sm text-gray-600 dark:text-gray-400">Entra en tu perfil de juego, pulsa sobre tu nombre y utiliza una tarjeta de renombramiento (Rename Card).</p>
        </div>
        <div className="p-4 bg-gray-50 dark:bg-gray-800/60 rounded-xl border border-gray-200 dark:border-gray-700">
          <strong className="block text-gray-900 dark:text-gray-100 font-bold mb-1">¿Los símbolos causan problemas de visualización?</strong>
          <p className="text-sm text-gray-600 dark:text-gray-400">Los símbolos aquí listados han sido probados y son 100% compatibles con el motor de renderizado de PUBG y BGMI.</p>
        </div>
      </div>
    </BlogLayoutES>
  );
}
