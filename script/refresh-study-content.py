#!/usr/bin/env python3
"""Refresh seed-data.ts: clean explanations, add Cap. 3 MC, add source-backed explanations."""

from __future__ import annotations

import json
import os
import re
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SEED_PATH = ROOT / "server" / "seed-data.ts"
UPLOADS = Path("/home/ubuntu/.cursor/projects/workspace/uploads")
REVIEW_PATH = Path("/tmp/academia/explanation-review.json")
EG_EXPLANATIONS_PATH = Path(__file__).resolve().parent / "eg-explanations.json"

SOURCE_FILES = [
    (UPLOADS / "01_guias_cap1_a_cap3_e1df.txt", "Guías Cap. 1–3"),
    (UPLOADS / "02_guias_cap4_a_cap6_2065.txt", "Guías Cap. 4–6"),
    (UPLOADS / "OCR_cap_3__capitulo_3_65c8.txt", "Capítulo 3 — Apuntes"),
    (UPLOADS / "guides_practice_clean_9506.json", "Preguntas de práctica de las guías"),
]


def norm(text: str) -> str:
    text = unicodedata.normalize("NFKD", text or "")
    text = "".join(ch for ch in text if not unicodedata.combining(ch))
    text = text.lower()
    text = re.sub(r"[^a-z0-9]+", " ", text)
    return re.sub(r"\s+", " ", text).strip()


STOP = {
    "para", "como", "cual", "cuales", "cuando", "donde", "porque", "sobre", "entre",
    "desde", "hasta", "este", "esta", "estos", "estas", "esto", "esa", "ese", "esos",
    "esas", "una", "uno", "unos", "unas", "del", "las", "los", "con", "por", "que",
    "qué", "the", "and", "for", "what", "which", "when", "who", "whom", "whose",
    "siguiente", "siguientes", "siguente", "mejor", "manera", "describe", "puede",
    "pueden", "debe", "deben", "tiene", "tienen", "hace", "hacer", "todo", "toda",
    "todos", "todas", "excepto", "seguro", "seguros", "poliza", "polizas", "vida",
}


def tokens(text: str) -> list[str]:
    return [t for t in norm(text).split() if len(t) > 3 and t not in STOP]


def extract_json_array(src: str, marker: str) -> tuple[int, int, list]:
    start = src.index(marker)
    assign = src.index("=", start)
    bracket = src.index("[", assign)
    depth = 0
    in_str = False
    escape = False
    for i, ch in enumerate(src[bracket:], start=bracket):
        if in_str:
            if escape:
                escape = False
            elif ch == "\\":
                escape = True
            elif ch == '"':
                in_str = False
            continue
        if ch == '"':
            in_str = True
        elif ch == "[":
            depth += 1
        elif ch == "]":
            depth -= 1
            if depth == 0:
                raw = src[bracket : i + 1]
                return bracket, i + 1, json.loads(raw)
    raise RuntimeError(f"Could not parse array after {marker}")


def dump_ts_array(data) -> str:
    return json.dumps(data, ensure_ascii=False, indent=2)


def clean_explanation(text: str | None) -> str | None:
    if not text:
        return text
    e = text.strip()
    e = re.sub(r"\s*·\s*C LAVE DE RESPUESTAS.*$", "", e, flags=re.I)
    e = re.sub(r"\s*·\s*CLAVE DE RESPUESTAS.*$", "", e, flags=re.I)
    e = re.sub(
        r"\s*\((?:[^)]*(?:anotar(?:lo)?|no está(?:n)? en la(?:s)? guía(?:s)?|ojo:|error de traducción|la guía dice)[^)]*)\)",
        "",
        e,
        flags=re.I,
    )
    e = re.sub(r"\s*·\s*No está en las guías[^·]*", "", e, flags=re.I)
    e = re.sub(r"\s*·\s*igual que [^·]*pregunta\s*$", "", e, flags=re.I)
    e = re.sub(r"\s*·\s*Cap\. 2 Tal Cual, pág\.\s*$", "", e)
    e = re.sub(r"\s*\(2ª vez que falla este tema:[^)]*\)", "", e, flags=re.I)
    e = re.sub(r"\s*·\s*$", "", e)
    e = re.sub(r"\s{2,}", " ", e)
    e = e.replace(" · ", ". ")
    e = re.sub(r"\.\s*\.", ".", e)
    e = e.strip(" .")
    if e and not e.endswith((".", "?", "!")):
        e += "."
    return e or None


CAP3_MC = [
    {
        "question": "¿Cuáles anexos (riders) SÍ reducen el beneficio final por fallecimiento?",
        "answer": "Los beneficios acelerados en vida y el anexo de cuidado a largo plazo",
        "hint": "Adelantan dinero del beneficio por muerte",
        "options": [
            "La exención de prima y el beneficio del pagador",
            "Los beneficios acelerados en vida y el anexo de cuidado a largo plazo",
            "La muerte accidental (AD&D) y la asegurabilidad garantizada",
            "El anexo familiar y la devolución de primas",
        ],
        "correctIndex": 1,
        "explanation": "Los beneficios acelerados y el cuidado a largo plazo adelantan dinero del beneficio por muerte, así que reducen lo que recibe el beneficiario. La exención de prima, el beneficio del pagador, AD&D, la asegurabilidad garantizada, el anexo familiar y la devolución de primas no reducen ese beneficio.",
        "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
        "categoryName": "Capítulo 3",
    },
    {
        "question": "Si el asegurado queda totalmente incapacitado, ¿qué hace el anexo de Exención de Prima?",
        "answer": "La compañía paga las primas tras un período de espera habitual de 6 meses, sin reducir el beneficio por muerte",
        "hint": "La compañía paga la prima",
        "options": [
            "Cancela la póliza y devuelve el valor en efectivo",
            "Reduce el beneficio por muerte a la mitad",
            "La compañía paga las primas tras un período de espera habitual de 6 meses, sin reducir el beneficio por muerte",
            "Convierte la póliza en un seguro a término de un año",
        ],
        "correctIndex": 2,
        "explanation": "La exención de prima libera al asegurado del pago si queda totalmente incapacitado. Suele haber una espera de 6 meses. Solo mantiene la póliza vigente; no reduce el beneficio por muerte.",
        "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
        "categoryName": "Capítulo 3",
    },
    {
        "question": "En una póliza juvenil, si el padre o pagador muere o queda incapacitado, ¿qué anexo hace que la aseguradora asuma las primas?",
        "answer": "Beneficio del pagador",
        "hint": "Pólizas de niños",
        "options": [
            "Exención de prima",
            "Beneficio del pagador",
            "Asegurabilidad garantizada",
            "Devolución de primas",
        ],
        "correctIndex": 1,
        "explanation": "El beneficio del pagador se usa en pólizas juveniles: si quien paga muere o queda incapacitado, la aseguradora asume las primas hasta que el hijo llega a la mayoría de edad (21 o 25 años). La exención de prima protege al asegurado, no al pagador.",
        "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
        "categoryName": "Capítulo 3",
    },
    {
        "question": "Un asegurado se casa y quiere aumentar su cobertura. ¿Qué anexo le permite comprar más seguro sin examen médico?",
        "answer": "Comprar más cobertura en fechas futuras o eventos de vida sin presentar evidencia médica",
        "hint": "Más cobertura sin examen",
        "options": [
            "Cobrar el valor en efectivo sin cancelar la póliza",
            "Comprar más cobertura en fechas futuras o eventos de vida sin presentar evidencia médica",
            "Recibir el doble del beneficio si la muerte es accidental",
            "Devolver todas las primas si el asegurado sobrevive al plazo",
        ],
        "correctIndex": 1,
        "explanation": "La asegurabilidad garantizada permite aumentar la cobertura en fechas futuras o eventos como casarse o tener un hijo, sin pruebas médicas de asegurabilidad.",
        "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
        "categoryName": "Capítulo 3",
    },
    {
        "question": "¿Qué integra la disposición obligatoria de Contrato Completo?",
        "answer": "La póliza, una copia de la solicitud y los anexos (riders)",
        "hint": "Póliza + solicitud + anexos",
        "options": [
            "Solo la póliza y el recibo de prima",
            "La póliza, una copia de la solicitud y los anexos (riders)",
            "La Guía del Comprador y el informe del agente",
            "El MIB, el APS y la solicitud",
        ],
        "correctIndex": 1,
        "explanation": "El contrato completo está formado por la póliza, una copia de la solicitud y los anexos. Evita que la aseguradora imponga acuerdos externos o verbales.",
        "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
        "categoryName": "Capítulo 3",
    },
    {
        "question": "¿Cuánto dura el Período de Gracia y qué ocurre si el asegurado muere durante ese tiempo?",
        "answer": "30 días; la aseguradora paga el beneficio menos la prima pendiente",
        "hint": "30 días",
        "options": [
            "10 días; no se paga ningún beneficio",
            "14 días; se paga el beneficio completo sin descuento",
            "30 días; la aseguradora paga el beneficio menos la prima pendiente",
            "60 días; se aplica el préstamo automático de inmediato",
        ],
        "correctIndex": 2,
        "explanation": "El período de gracia da 30 días adicionales para pagar una prima vencida sin perder cobertura. Si el asegurado fallece en esos 30 días, se paga el beneficio menos la prima pendiente.",
        "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
        "categoryName": "Capítulo 3",
    },
    {
        "question": "Si pasa el período de gracia y la prima sigue sin pagarse, ¿qué hace el Préstamo Automático de Prima (APL)?",
        "answer": "Si pasa el período de gracia sin pago, la aseguradora toma un préstamo del valor en efectivo para cubrir la prima, si hay valor suficiente",
        "hint": "Evita la caducidad",
        "options": [
            "Cancela la póliza el mismo día del vencimiento",
            "Si pasa el período de gracia sin pago, la aseguradora toma un préstamo del valor en efectivo para cubrir la prima, si hay valor suficiente",
            "Aumenta la prima el año siguiente",
            "Convierte la póliza en seguro saldado reducido",
        ],
        "correctIndex": 1,
        "explanation": "El APL evita la caducidad: después del período de gracia, la aseguradora toma un préstamo del valor en efectivo para pagar la prima atrasada, solo si hay valor suficiente.",
        "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
        "categoryName": "Capítulo 3",
    },
    {
        "question": "En Florida, ¿cuál es la tasa máxima de interés de un préstamo de póliza?",
        "answer": "10%",
        "hint": "Máximo en Florida",
        "options": ["5%", "8%", "10%", "12%"],
        "correctIndex": 2,
        "explanation": "En Florida el interés máximo de un préstamo sobre la póliza es 10% fijo. Si el asegurado muere sin pagarlo, el saldo más intereses se descuenta del beneficio por fallecimiento.",
        "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
        "categoryName": "Capítulo 3",
    },
    {
        "question": "¿Cuál es el plazo de Restablecimiento (Reinstatement) de una póliza de vida caducada en Florida?",
        "answer": "2 años",
        "hint": "Excepción de Florida",
        "options": ["1 año", "2 años", "3 años", "5 años"],
        "correctIndex": 1,
        "explanation": "En Florida el plazo para restablecer una póliza de vida caducada es 2 años. En la mayoría de los demás estados el estándar es 3 años. Hay que pagar primas vencidas más intereses y presentar prueba de asegurabilidad.",
        "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
        "categoryName": "Capítulo 3",
    },
    {
        "question": "Tras 2 años de vigencia, ¿qué establece la Disposición de Incontestabilidad?",
        "answer": "La aseguradora no puede negar un reclamo por errores u omisiones en la solicitud, salvo fraude intencional o error de edad o sexo",
        "hint": "2 años",
        "options": [
            "La póliza se cancela automáticamente si hubo cualquier error",
            "La aseguradora no puede negar un reclamo por errores u omisiones en la solicitud, salvo fraude intencional o error de edad o sexo",
            "El beneficiario puede cambiar todas las cláusulas",
            "Las primas dejan de cobrarse",
        ],
        "correctIndex": 1,
        "explanation": "Después de 2 años la póliza se vuelve incontestable por errores u omisiones en la solicitud. Las excepciones son el fraude intencional comprobado y el error de edad o sexo, que se corrige ajustando el beneficio.",
        "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
        "categoryName": "Capítulo 3",
    },
    {
        "question": "Si el asegurado declaró mal su edad, ¿qué hace la Cláusula de Edad o Sexo Incorrecto?",
        "answer": "No cancela la póliza; ajusta el beneficio a lo que las primas habrían comprado según la edad o sexo real",
        "hint": "Ajusta, no cancela",
        "options": [
            "Cancela la póliza y no devuelve primas",
            "No cancela la póliza; ajusta el beneficio a lo que las primas habrían comprado según la edad o sexo real",
            "Obliga a pagar el doble de prima",
            "Pasa el beneficio al patrimonio del asegurado",
        ],
        "correctIndex": 1,
        "explanation": "Un error de edad o sexo no cancela la póliza. La aseguradora ajusta el beneficio por muerte a la cantidad que las primas pagadas habrían comprado con la edad o el sexo correcto.",
        "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
        "categoryName": "Capítulo 3",
    },
    {
        "question": "En Florida, ¿cuánto dura el Período de Mirada Gratis (Free Look)?",
        "answer": "14 días para pólizas nuevas y 30 días en reemplazos, desde la entrega de la póliza",
        "hint": "14 / 30 días",
        "options": [
            "10 días para pólizas nuevas y 20 días en reemplazos",
            "14 días para pólizas nuevas y 30 días en reemplazos, desde la entrega de la póliza",
            "30 días para pólizas nuevas y 14 días en reemplazos",
            "60 días en todos los casos",
        ],
        "correctIndex": 1,
        "explanation": "En Florida el Free Look es de 14 días para pólizas nuevas y 30 días cuando hay reemplazo. El plazo se cuenta desde la entrega de la póliza.",
        "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
        "categoryName": "Capítulo 3",
    },
    {
        "question": "¿Qué tipo de cesión transfiere todos los derechos de la póliza de forma permanente a un nuevo dueño?",
        "answer": "Cesión absoluta",
        "hint": "Permanente vs. garantía",
        "options": [
            "Cesión colateral",
            "Cesión absoluta",
            "Designación de beneficiario",
            "Opción de no caducidad",
        ],
        "correctIndex": 1,
        "explanation": "La cesión absoluta transfiere de forma permanente todos los derechos a un nuevo dueño. La cesión colateral es temporal, como garantía de un préstamo: el acreedor cobra primero y el beneficiario recibe lo que sobre.",
        "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
        "categoryName": "Capítulo 3",
    },
    {
        "question": "¿El beneficiario necesita interés asegurable?",
        "answer": "No; es el único que no necesita interés asegurable al momento de la solicitud",
        "hint": "El beneficiario no lo necesita",
        "options": [
            "Sí, igual que el solicitante",
            "No; es el único que no necesita interés asegurable al momento de la solicitud",
            "Solo si es irrevocable",
            "Solo si es el cónyuge",
        ],
        "correctIndex": 1,
        "explanation": "El beneficiario no necesita interés asegurable. Un beneficiario revocable se puede cambiar libremente; uno irrevocable solo se cambia con su permiso escrito.",
        "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
        "categoryName": "Capítulo 3",
    },
    {
        "question": "En Florida, si el beneficiario primario muere dentro de los 90 días posteriores al asegurado, ¿qué asume la Cláusula de Desastre Común?",
        "answer": "Que el beneficiario primario murió primero, y el beneficio pasa al contingente",
        "hint": "Regla de 90 días",
        "options": [
            "Que el asegurado murió primero y el beneficio va al patrimonio del primario",
            "Que el beneficiario primario murió primero, y el beneficio pasa al contingente",
            "Que ambos mueren al mismo tiempo y no se paga nada",
            "Que la póliza se restablece a nombre del contingente",
        ],
        "correctIndex": 1,
        "explanation": "La cláusula de desastre común asume que el beneficiario primario murió primero, incluso si fallece dentro de los 90 días posteriores al asegurado. Así el beneficio pasa al contingente o, si no hay, al patrimonio del asegurado.",
        "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
        "categoryName": "Capítulo 3",
    },
    {
        "question": "Si el dueño no elige una opción de no caducidad dentro de 60 días, ¿cuál se aplica por defecto?",
        "answer": "Término extendido",
        "hint": "RET; la E es la predeterminada",
        "options": [
            "Seguro de pago reducido",
            "Término extendido",
            "Valor de rescate en efectivo",
            "Suma global del beneficio por muerte",
        ],
        "correctIndex": 1,
        "explanation": "Las opciones de no caducidad son RET: seguro de pago reducido, término extendido y valor de rescate. Si el dueño no elige en 60 días, se aplica el término extendido: misma cobertura, pero temporal.",
        "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
        "categoryName": "Capítulo 3",
    },
    {
        "question": "Si no se elige una opción de liquidación del beneficio por muerte, ¿cómo se paga por defecto?",
        "answer": "En suma global",
        "hint": "Pago único",
        "options": [
            "En suma global",
            "Como renta vitalicia",
            "Solo intereses",
            "En período fijo de 10 años",
        ],
        "correctIndex": 0,
        "explanation": "Las opciones de liquidación son suma global, período fijo, cantidad fija, renta vitalicia e interés solamente. Si no se elige ninguna, la aseguradora paga en suma global.",
        "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
        "categoryName": "Capítulo 3",
    },
    {
        "question": "¿En qué tipo de pólizas se pagan dividendos y están garantizados?",
        "answer": "Solo en pólizas participantes (mutuales) y no están garantizados",
        "hint": "CRAPPO",
        "options": [
            "En todas las pólizas de acciones y sí están garantizados",
            "Solo en pólizas participantes (mutuales) y no están garantizados",
            "Solo en seguros a término y sí están garantizados",
            "Solo en anualidades variables y sí están garantizados",
        ],
        "correctIndex": 1,
        "explanation": "Los dividendos se pagan solo en pólizas participantes de compañías mutuales y no están garantizados. Las opciones se recuerdan con CRAPPO: cobro en efectivo, reducir prima, acumular con interés, adiciones pagadas, póliza pagada total y término de un año.",
        "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
        "categoryName": "Capítulo 3",
    },
    {
        "question": "Si el suicidio ocurre durante los primeros 2 años de la póliza, ¿qué suele pagar la aseguradora?",
        "answer": "Solo las primas pagadas",
        "hint": "Suicidio = 2 años",
        "options": [
            "El beneficio completo por muerte",
            "Solo las primas pagadas",
            "El valor en efectivo más el beneficio",
            "Nada, ni siquiera las primas",
        ],
        "correctIndex": 1,
        "explanation": "El suicidio no está cubierto si ocurre en los primeros 2 años de emitida la póliza. En ese caso se devuelven las primas. Otras exclusiones comunes son guerra o servicio militar activo y ocupaciones peligrosas.",
        "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
        "categoryName": "Capítulo 3",
    },
    {
        "question": "¿En qué se diferencia un retiro parcial de un préstamo de póliza?",
        "answer": "El retiro no se devuelve, reduce el beneficio por muerte y puede generar impuestos si excede las primas pagadas",
        "hint": "El retiro es definitivo",
        "options": [
            "El retiro se devuelve con intereses y no afecta el beneficio",
            "El retiro no se devuelve, reduce el beneficio por muerte y puede generar impuestos si excede las primas pagadas",
            "El préstamo siempre cancela la póliza",
            "Ambos son exactamente lo mismo",
        ],
        "correctIndex": 1,
        "explanation": "Un retiro parcial, común en vida universal, saca dinero de forma definitiva, reduce el beneficio por muerte y puede tributar si lo retirado supera las primas pagadas. Un préstamo usa el valor en efectivo como garantía y se puede devolver.",
        "source": "Capítulo 3 — Apuntes y Cuadros Comparativos",
        "categoryName": "Capítulo 3",
    },
]


CURATED = [
    {
        "all": ["completamente", "seguro social"],
        "any": ["creditos", "asegurado"],
        "explanation": "En el Seguro Social, 40 créditos (10 años de trabajo) hacen al trabajador completamente asegurado, con derecho a todos los beneficios, incluida la incapacidad. Guía Cap. 4.",
    },
    {
        "all": ["actualmente", "seguro social"],
        "any": ["creditos", "minimo"],
        "explanation": "El estatus de asegurado actual o parcial requiere entre 6 y 13 créditos. Da beneficios limitados y no equivale a estar completamente asegurado. Guía Cap. 4.",
    },
    {
        "all": ["recibo condicional", "fecha de vigencia"],
        "any": ["examen medico", "solicitud"],
        "explanation": "Si se pagó la prima con la solicitud y hay recibo condicional, la cobertura empieza en la fecha de la solicitud o del examen médico, lo que ocurra más tarde. Guía Cap. 1.",
    },
    {
        "all": ["periodo de anualidad"],
        "any": ["acumulado", "anualizacion", "ingreso"],
        "explanation": "La anualidad tiene dos períodos: acumulación, cuando el dinero crece, y anualización o liquidación, cuando lo acumulado se convierte en pagos de ingreso. Guía Cap. 2.",
    },
    {
        "all": ["clausula de aseguramiento"],
        "any": ["promesa", "pagar"],
        "explanation": "La cláusula de aseguramiento es la promesa escrita de la aseguradora de pagar el beneficio por muerte. Guía Cap. 3.",
    },
    {
        "all": ["vida directa"],
        "any": ["censualista", "pagos cesaran", "muere"],
        "explanation": "En la anualidad de vida directa o pura, los pagos terminan al morir el censualista; el beneficiario no recibe el resto del principal. Guía Cap. 2.",
    },
    {
        "all": ["20 pagos"],
        "any": ["vida entera", "beneficio de muerte"],
        "explanation": "En vida entera de pago limitado, como 20 pagos, las primas se pagan durante ese plazo o hasta la muerte, lo que ocurra primero, y la cobertura sigue hasta los 100 años. Guía Cap. 2.",
    },
    {
        "all": ["interes solamente"],
        "any": ["liquidacion", "beneficiario"],
        "none": ["no caducidad", "excepto"],
        "explanation": "Con la opción de interés solamente, la aseguradora retiene el capital y paga al beneficiario solo los intereses. Guía Cap. 3.",
    },
    {
        "all": ["designacion de clase"],
        "any": ["beneficiario", "grupo", "nombre"],
        "explanation": "Una designación por clase nombra un grupo genérico, como “mis hijos”, en lugar de personas con nombre y apellido. Guía Cap. 3.",
    },
    {
        "all": ["inscripcion abierta"],
        "any": ["asegurabilidad", "seleccion adversa"],
        "explanation": "Fuera de la inscripción abierta, el asegurador puede pedir evidencia de asegurabilidad para reducir la selección adversa. Guía Cap. 4.",
    },
    {
        "all": ["grants and revokes licenses"],
        "any": ["department of financial services"],
        "explanation": "En Florida, el Department of Financial Services (DFS) otorga y revoca las licencias de seguros. Guía Cap. 5 Parte 1.",
    },
    {
        "all": ["educacion continua"],
        "any": ["24 horas", "mantener una licencia"],
        "explanation": "Para mantener la licencia en Florida hay que completar 24 horas de educación continua cada 2 años. Guía Cap. 5 Parte 1.",
    },
    {
        "all": ["guia del comprador"],
        "any": ["naic", "asociacion nacional"],
        "explanation": "La Guía del Comprador es un folleto educativo preparado por la NAIC y adoptado por Florida. Guía Cap. 6.",
    },
    {
        "all": ["free look", "14"],
        "any": ["no aceptar", "dias"],
        "explanation": "En Florida el período de mirada gratis es de 14 días para pólizas nuevas, contados desde la entrega. Guía Cap. 3.",
    },
]


def load_passages() -> list[dict]:
    passages: list[dict] = []
    for path, label in SOURCE_FILES:
        if not path.exists():
            continue
        raw = path.read_text(encoding="utf-8", errors="ignore")
        if path.suffix == ".json":
            data = json.loads(raw)
            for items in data.values():
                for item in items:
                    why = (item.get("why") or "").strip()
                    if why:
                        passages.append(
                            {
                                "text": f"{item.get('q', '')} {why}",
                                "label": label,
                                "norm": norm(f"{item.get('q', '')} {why} {item.get('answer', '')}"),
                            }
                        )
            continue
        for line in raw.splitlines():
            clean = re.sub(r"\s+", " ", line).strip(" •-\t")
            if len(clean) < 35:
                continue
            if "?" in clean or clean.startswith("○") or re.match(r"^[A-D][\.\)]\s", clean):
                continue
            if re.match(r"^\d+[\.\)]\s", clean):
                continue
            passages.append({"text": clean[:400], "label": label, "norm": norm(clean)})
    return passages


APPROVED = [
    {
        "all": ["irrevocable"],
        "any": ["beneficiario"],
        "explanation": "Un beneficiario irrevocable solo se puede cambiar con su permiso escrito. Guía Cap. 3.",
    },
    {
        "all": ["anualidad cierta"],
        "any": ["periodo", "corto plazo", "fijo"],
        "explanation": "En la anualidad cierta, si el censualista muere, el beneficiario recibe lo que falte del período acordado. Guía Cap. 2.",
    },
    {
        "all": ["diferida"],
        "any": ["pagos de prima periodicos", "despues de"],
        "explanation": "Una anualidad diferida empieza a pagar después de 12 meses. Guía Cap. 2.",
    },
    {
        "all": ["beneficios acelerados"],
        "any": ["enfermedad terminal", "beneficio de muerte"],
        "explanation": "Los beneficios acelerados adelantan dinero del beneficio por muerte, así que el pago final al beneficiario queda más pequeño. Guía Cap. 3.",
    },
    {
        "all": ["consideracion"],
        "any": ["declaraciones", "prima"],
        "explanation": "La consideración del asegurado es pagar la prima y dar las declaraciones de la solicitud; la de la aseguradora es prometer el pago del beneficio. Guía Cap. 1 y Cap. 3.",
    },
    {
        "all": ["horas extras", "educacion continua"],
        "any": ["proximo periodo", "siguiente"],
        "explanation": "Si el agente acumula más horas de educación continua de las necesarias, puede contarlas para el siguiente período. Guía Cap. 5 Parte 1.",
    },
    {
        "all": ["mezcla"],
        "any": ["prima", "fondos personales"],
        "explanation": "Mezclar las primas con fondos personales viola la responsabilidad fiduciaria del productor. Guía Cap. 5 Parte 2.",
    },
    {
        "all": ["prima unica"],
        "any": ["valor en efectivo inmediato", "vida entera"],
        "explanation": "La prima única financia la póliza completa desde el primer día, por eso crea valor en efectivo de inmediato. Guía Cap. 2.",
    },
    {
        "all": ["persona clave"],
        "any": ["primas", "deducibles"],
        "explanation": "En el seguro de persona clave, las primas no son deducibles como gasto del negocio y el beneficio por muerte no tributa. Guía Cap. 4.",
    },
    {
        "all": ["unilateral"],
        "any": ["asegurador", "legalmente"],
        "explanation": "Un contrato de seguro es unilateral: solo la aseguradora está legalmente obligada a cumplir. Guía Cap. 1.",
    },
    {
        "all": ["declaracion de buena salud"],
        "any": ["entrega"],
        "explanation": "Si hubo retraso entre la solicitud y la entrega, la aseguradora puede pedir una declaración de buena salud que confirme que la salud del asegurado no cambió. Guía Cap. 1.",
    },
    {
        "all": ["valor de rescate en efectivo"],
        "any": ["no tiene mas obligaciones", "valor suscrito"],
        "explanation": "Con el valor de rescate en efectivo, el dueño termina la póliza y recibe el ahorro acumulado; la aseguradora ya no debe el beneficio por muerte. Guía Cap. 3.",
    },
    {
        "all": ["cantidad fija"],
        "any": ["especifica la cantidad", "cantidad fija de su eleccion"],
        "explanation": "En la opción de cantidad fija se define el monto de cada pago y el plazo varía hasta agotar el beneficio. Guía Cap. 3.",
    },
    {
        "all": ["patrimonio del asegurado"],
        "any": ["beneficiario"],
        "explanation": "Si no hay beneficiarios designados vivos al fallecer el asegurado, el beneficio pasa al patrimonio del asegurado. Guía Cap. 3.",
    },
    {
        "all": ["difamacion"],
        "any": ["declaraciones", "otra compania"],
        "explanation": "Hacer declaraciones maliciosamente críticas sobre otra aseguradora es difamación. Guía Cap. 5 Parte 2.",
    },
    {
        "all": ["educacion continua"],
        "any": ["2 anos"],
        "explanation": "Los requisitos de educación continua se cumplen cada 2 años. Guía Cap. 5 Parte 1.",
    },
    {
        "all": ["educacion continua", "24"],
        "any": ["horas", "recien licenciado"],
        "explanation": "Un agente con menos de 6 años de licencia debe completar 24 horas de educación continua cada 2 años. Guía Cap. 5 Parte 1.",
    },
    {
        "all": ["desastre comun"],
        "any": ["mismo accidente", "beneficiario"],
        "explanation": "Si asegurado y beneficiario primario mueren en el mismo accidente, se asume que el primario murió primero y el beneficio pasa al contingente. Guía Cap. 3.",
    },
    {
        "all": ["termino extendido"],
        "any": ["valor en efectivo", "seguro de t"],
        "explanation": "Con el término extendido, el valor en efectivo compra un seguro a término por el mismo monto nominal, durante el tiempo que ese valor alcance a pagar. Guía Cap. 3.",
    },
    {
        "all": ["prestamos pendientes"],
        "any": ["beneficio por muerte", "vida entera"],
        "explanation": "Si el asegurado muere sin pagar un préstamo de la póliza, el saldo más intereses se descuenta del beneficio por fallecimiento. Guía Cap. 3.",
    },
    {
        "all": ["periodo cierto"],
        "any": ["toda la vida", "minimo de anos"],
        "explanation": "La anualidad de vida con período cierto paga de por vida y garantiza un mínimo de años al beneficiario. Guía Cap. 2.",
    },
]


def approved_explanation(card: dict) -> str | None:
    blob = norm(card["question"] + " " + card["answer"])
    for rule in APPROVED:
        if not all(norm(n) in blob for n in rule["all"]):
            continue
        if rule.get("any") and not any(norm(n) in blob for n in rule["any"]):
            continue
        return rule["explanation"]
    return None


def curated_explanation(card: dict) -> str | None:
    blob = norm(card["question"] + " " + card["answer"])
    for rule in CURATED:
        if not all(norm(n) in blob for n in rule["all"]):
            continue
        if rule.get("any") and not any(norm(n) in blob for n in rule["any"]):
            continue
        if rule.get("none") and any(norm(n) in blob for n in rule["none"]):
            continue
        return rule["explanation"]
    return None


def auto_explanation(card: dict, passages: list[dict]) -> dict | None:
    q_toks = set(tokens(card["question"]))
    a_toks = set(tokens(card["answer"]))
    ans_n = norm(card["answer"])
    if not q_toks:
        return None
    best = None
    best_score = 0.0
    for p in passages:
        q_hits = sum(1 for t in q_toks if t in p["norm"])
        a_hits = sum(1 for t in a_toks if t in p["norm"]) if a_toks else 0
        ans_in = 1 if ans_n and len(ans_n) >= 6 and ans_n in p["norm"] else 0
        if q_hits < 2:
            continue
        if not ans_in and a_hits < 2:
            continue
        score = q_hits * 1.4 + a_hits * 1.8 + ans_in * 4
        if score > best_score:
            best_score = score
            best = p
    if not best or best_score < 9:
        return None
    snippet = best["text"]
    snippet = re.sub(r"\s+", " ", snippet).strip()
    if len(snippet) > 320:
        snippet = snippet[:317].rsplit(" ", 1)[0] + "…"
    explanation = f"{snippet} ({best['label']})."
    return {"explanation": explanation, "score": best_score, "source": best["label"], "snippet": snippet}


def load_eg_explanations() -> dict[str, str]:
    if not EG_EXPLANATIONS_PATH.exists():
        return {}
    data = json.loads(EG_EXPLANATIONS_PATH.read_text(encoding="utf-8"))
    return {q: e for q, e in data.items() if isinstance(q, str) and isinstance(e, str) and e.strip()}


def add_source_explanations(cards: list[dict], passages: list[dict]) -> tuple[int, list]:
    added = 0
    review = []
    stored = load_eg_explanations()
    for card in cards:
        if card.get("explanation"):
            continue
        if card.get("categoryName") != "Examen General":
            continue
        stored_expl = stored.get(card["question"])
        if stored_expl:
            card["explanation"] = stored_expl
            added += 1
            review.append({"q": card["question"], "a": card["answer"], "e": stored_expl, "kind": "stored"})
            continue
        curated = curated_explanation(card) or approved_explanation(card)
        if curated:
            card["explanation"] = curated
            added += 1
            review.append({"q": card["question"], "a": card["answer"], "e": curated, "kind": "curated"})
            continue
    return added, review


def main() -> None:
    src = SEED_PATH.read_text(encoding="utf-8")
    src = src.replace("export const CONTENT_VERSION = 'v3-2026-12-18';", "export const CONTENT_VERSION = 'v4-2026-12-19';")

    cat_start, cat_end, categories = extract_json_array(src, "export const SEED_CATEGORIES")
    doc_start, doc_end, documents = extract_json_array(src, "export const SEED_DOCUMENTS")
    card_start, card_end, cards = extract_json_array(src, "export const SEED_FLASHCARDS")

    cleaned = 0
    for card in cards:
        old = card.get("explanation")
        new = clean_explanation(old)
        if old != new:
            card["explanation"] = new
            cleaned += 1

    existing_q = {norm(c["question"]) for c in cards}
    added_mc = 0
    for item in CAP3_MC:
        if norm(item["question"]) not in existing_q:
            cards.append(item)
            added_mc += 1

    passages = load_passages()
    added_expl, review = add_source_explanations(cards, passages)

    counts: dict[str, int] = {}
    for card in cards:
        counts[card["categoryName"]] = counts.get(card["categoryName"], 0) + 1
    for cat in categories:
        cat["cardCount"] = counts.get(cat["name"], cat["cardCount"])

    if not any(d["fileName"] == "Capitulo2_Hoja_Adicional.pdf" for d in documents):
        documents.insert(
            2,
            {
                "title": "Capítulo 2 — Hoja adicional (mis apuntes)",
                "description": "Esquema de tipos de seguro de vida (término y permanente) y anualidades: acumulación, anualización, inmediata vs. diferida e intereses.",
                "fileName": "Capitulo2_Hoja_Adicional.pdf",
                "fileType": "application/pdf",
                "fileSize": 71486,
                "objectPath": "/docs/Capitulo2_Hoja_Adicional.pdf",
                "categoryTag": "guias",
            },
        )

    # Rebuild file from original header pieces
    header_end = src.index("export const SEED_CATEGORIES")
    header = src[:header_end]
    new_src = (
        header
        + "export const SEED_CATEGORIES: SeedCategory[] = "
        + dump_ts_array(categories)
        + ";\n\nexport const SEED_DOCUMENTS: SeedDocument[] = "
        + dump_ts_array(documents)
        + ";\n\nexport const SEED_FLASHCARDS: SeedFlashcard[] = "
        + dump_ts_array(cards)
        + ";\n"
    )
    SEED_PATH.write_text(new_src, encoding="utf-8")
    REVIEW_PATH.write_text(json.dumps(review, ensure_ascii=False, indent=2), encoding="utf-8")

    mc = sum(1 for c in cards if c.get("options"))
    expl = sum(1 for c in cards if c.get("explanation"))
    print(f"cleaned explanations: {cleaned}")
    print(f"added Cap 3 MC: {added_mc}")
    print(f"added EG explanations: {added_expl}")
    print(f"totals cards={len(cards)} mc={mc} expl={expl} docs={len(documents)}")
    print("category counts", counts)
    print("review written", REVIEW_PATH, "items", len(review))


if __name__ == "__main__":
    main()
