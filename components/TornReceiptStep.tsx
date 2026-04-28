interface Props {
  number: string;
  title: string;
  body: string;
  rotate: string;
}
export function TornReceiptStep({ number, title, body, rotate }: Props) {
  return (
    <div className={`paper rounded-sm p-7 ${rotate} hover:rotate-0 transition-transform duration-300`}>
      <div className="font-display font-light text-[80px] leading-none text-khaate-gold/80">{number}</div>
      <h3 className="font-display text-2xl mt-2">{title}</h3>
      <p className="mt-3 text-sm text-khaate-ink/65 leading-relaxed">{body}</p>
      <div className="mt-6 border-t border-dashed border-khaate-ink/15 pt-3 font-mono text-[9px] tracking-[0.25em] text-khaate-ink/40">
        STEP {number} / 03
      </div>
    </div>
  );
}
