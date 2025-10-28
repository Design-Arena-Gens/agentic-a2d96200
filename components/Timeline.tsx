interface TimelineItem {
  title: string;
  description: string;
  details?: string[];
}

interface TimelineProps {
  items: TimelineItem[];
}

export default function Timeline({ items }: TimelineProps) {
  return (
    <div className="relative ml-4 border-l border-dashed border-brand-200 pl-6">
      {items.map((item, index) => (
        <div key={item.title + index} className="relative pb-10">
          <span className="absolute -left-[29px] mt-1 flex h-5 w-5 items-center justify-center rounded-full border border-brand-300 bg-white text-[10px] font-semibold text-brand-600">
            {index + 1}
          </span>
          <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
          <p className="mt-2 text-sm text-slate-600">{item.description}</p>
          {item.details ? (
            <ul className="mt-3 list-inside list-disc text-sm text-slate-500">
              {item.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          ) : null}
        </div>
      ))}
    </div>
  );
}
