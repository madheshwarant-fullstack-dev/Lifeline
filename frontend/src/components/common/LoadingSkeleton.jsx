import React from 'react';

/**
 * LoadingSkeleton - Professional healthcare UI loading placeholders with smooth shimmer animation.
 * Replaces generic spinners with realistic card/table layouts for a premium SaaS feel.
 */

export const SkeletonBox = ({ width = '100%', height = '16px', borderRadius = '6px', className = '', style = {} }) => (
  <div
    className={`skeleton-shimmer ${className}`}
    style={{
      width,
      height,
      borderRadius,
      backgroundColor: '#E8EAED',
      ...style
    }}
  />
);

export const SkeletonMetricCard = () => (
  <div className="bc-card p-3 bg-white border rounded-3 shadow-xs h-100">
    <div className="d-flex align-items-center justify-content-between mb-2">
      <SkeletonBox width="60%" height="12px" />
      <SkeletonBox width="36px" height="36px" borderRadius="50%" />
    </div>
    <SkeletonBox width="45%" height="28px" className="my-2" />
    <SkeletonBox width="75%" height="10px" />
  </div>
);

export const SkeletonTableRow = ({ columns = 5 }) => (
  <tr>
    {Array.from({ length: columns }).map((_, i) => (
      <td key={i} className="py-3">
        <SkeletonBox width={i === 0 ? '70%' : i === 1 ? '40%' : '55%'} height="14px" />
      </td>
    ))}
  </tr>
);

export const SkeletonDashboard = () => (
  <div className="skeleton-dashboard-wrapper py-2">
    {/* Profile Header Banner Skeleton */}
    <div className="bc-card p-4 bg-white border rounded-3 shadow-xs mb-4">
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3">
        <div className="d-flex align-items-center gap-3">
          <SkeletonBox width="56px" height="56px" borderRadius="50%" />
          <div>
            <SkeletonBox width="180px" height="20px" className="mb-2" />
            <SkeletonBox width="260px" height="13px" />
          </div>
        </div>
        <div className="d-flex gap-2">
          <SkeletonBox width="110px" height="34px" borderRadius="20px" />
          <SkeletonBox width="110px" height="34px" borderRadius="20px" />
        </div>
      </div>
    </div>

    {/* Metric Cards Row Skeleton */}
    <div className="row g-3 mb-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="col-sm-6 col-lg-3">
          <SkeletonMetricCard />
        </div>
      ))}
    </div>

    {/* Content Table Skeleton */}
    <div className="bc-card p-4 bg-white border rounded-3 shadow-xs">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <SkeletonBox width="200px" height="18px" />
        <SkeletonBox width="120px" height="32px" borderRadius="8px" />
      </div>
      <div className="table-responsive">
        <table className="table align-middle mb-0">
          <thead>
            <tr>
              {Array.from({ length: 5 }).map((_, i) => (
                <th key={i} className="py-2">
                  <SkeletonBox width="60px" height="12px" />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 4 }).map((_, i) => (
              <SkeletonTableRow key={i} columns={5} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

export const SkeletonDonorCard = () => (
  <div className="bc-card p-3.5 bg-white border rounded-3 shadow-xs mb-3">
    <div className="d-flex align-items-start justify-content-between gap-3">
      <div className="d-flex align-items-center gap-2.5">
        <SkeletonBox width="46px" height="46px" borderRadius="50%" />
        <div>
          <SkeletonBox width="140px" height="16px" className="mb-1.5" />
          <SkeletonBox width="190px" height="12px" />
        </div>
      </div>
      <SkeletonBox width="38px" height="38px" borderRadius="8px" />
    </div>
    <div className="mt-3 pt-2.5 border-top d-flex justify-content-between align-items-center">
      <SkeletonBox width="110px" height="14px" />
      <SkeletonBox width="90px" height="28px" borderRadius="20px" />
    </div>
  </div>
);

export default SkeletonDashboard;

