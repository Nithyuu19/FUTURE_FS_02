import { capitalize } from '../../utils/helpers';

const StatusBadge = ({ status }) => {
  if (!status) return null;
  return (
    <span className={`badge badge-${status}`}>
      <span className="badge-dot" />
      {capitalize(status)}
    </span>
  );
};

export const SourceBadge = ({ source }) => {
  if (!source) return null;
  return (
    <span className={`badge badge-source-${source}`}>
      {capitalize(source)}
    </span>
  );
};

export default StatusBadge;
