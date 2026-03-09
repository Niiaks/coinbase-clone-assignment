function FeatureItem({ title, subtitle, icon }) {
  return (
    <div className="flex items-start gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors duration-150 cursor-pointer group">
      <div className="w-11 h-11 rounded-xl bg-gray-100 flex items-center justify-center shrink-0 text-lg group-hover:bg-gray-200 transition-colors duration-150">
        {icon}
      </div>
      <div className="flex flex-col">
        <span className="text-[15px] font-semibold text-gray-900 leading-tight">
          {title}
        </span>
        {subtitle && (
          <span className="text-[13px] text-gray-500 mt-0.5 leading-snug">
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
}

export default FeatureItem;
