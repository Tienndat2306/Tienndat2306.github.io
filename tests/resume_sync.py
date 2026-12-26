"""Check the shared CV facts from the repository root with Python and pypdf."""
from pathlib import Path
import re
from pypdf import PdfReader

root = Path(__file__).resolve().parents[1]
profile = (root / 'src/data.ts').read_text(encoding='utf8').split('export const stages')[0]
url = re.search(r"resume: '/([^']+)'", profile)[1]
pdf = ' '.join(page.extract_text() for page in PdfReader(root / 'public' / url).pages)
reader = (root / 'src/Resume.tsx').read_text(encoding='utf8') + profile

# The reader paraphrases the summary and leaves the phone number in the PDF.
facts = [
    'Nguyen Tien Dat', 'Data Engineer Intern', 'Ho Chi Minh City', 'HUIT',
    '3.66/4.0', '2023', '2027', 'Excellent Academic Scholarship', 'TOEIC 825',
    'Sentiment Analysis of Online Product Reviews on Tiki and Lazada',
    '225,659', '5,472', '92.33%', 'LinearSVC', 'PhoBERT', 'Gemini',
    'CineMatch: Self-Updating Movie & TV Recommendation Platform',
    '12 models|12 dbt models', '22 data tests', '2,370', 'pgvector', 'HNSW',
    *re.findall(r"(?:email: '|https://)([^']+)", profile),
]
for name, text in [('PDF', pdf), ('reader', reader)]:
    normalized = ' '.join(text.casefold().split()).replace('www.', '').replace(' / ', '/')
    missing = [fact for fact in facts if not any(
        option.casefold().removeprefix('www.') in normalized for option in fact.split('|')
    )]
    if missing:
        raise SystemExit(f'{name} missing {missing}')
print(f'CV checks passed for {len(facts)} shared facts')


