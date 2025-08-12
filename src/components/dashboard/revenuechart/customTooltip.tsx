/* eslint-disable @typescript-eslint/no-explicit-any */
 

export const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-200 cursor-pointer rounded-lg shadow-lg p-3">
        <p className="text-sm font-medium text-gray-900">{`${label}`}</p>
        <p className="text-sm text-gray-600">
          <span className="text-[#F59E0B] font-semibold">Revenue:</span>{' '}
          ₦{payload[0].value.toLocaleString()}
        </p>
      </div>
    );
  }
  return null;
};
 