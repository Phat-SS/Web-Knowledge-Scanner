export const apiOrigin = 'https://crm-api.siliconstack.com.au';

export function configureCrmApi(config, login = false) {
  const reads = ['/core/version/latest', '/identity/sessions/current', '/dealer/appearance-setting', '/identity/user-profile', '/identity/self/operations', '/core/organisations/informations', '/core/common/organization', '/report/report-list',
    '/lms/common/sales-owner', '/lms/common/source', '/lms/common/stage', '/core/common/countries',
    '/marketing/common/trigger-categories', '/marketing/common/template-types', '/core/query-preset',
    '/task-management/common/filter-assigned-users', '/task-management/common/assigned-users',
    '/task-management/common/task-priorities', '/task-management/common/task-types'];
  const auth = ['/identity/check-login-sso', '/identity/login'];
  for (const path of reads) config.security.allowedReadRequests.push({origin: apiOrigin, method: 'GET', path});
  if (login) {
    config.application.allowedPathPrefixes.push('/auth/select-organisation');
    for (const path of auth) config.security.allowedReadRequests.push({origin: apiOrigin, method: 'POST', path});
  }
}
export function allowCrmRead(url, method) {
  if (url.origin !== apiOrigin) return false;
  if (method === 'POST') {
    return url.pathname === '/report/report-list/execution' &&
      url.searchParams.get('name') === 'TotalLeads_DealerDetail' &&
      [...url.searchParams].every(([key,value]) =>
        key === 'name' ? value === 'TotalLeads_DealerDetail' :
        key === 'crm_report_requestId' && /^[a-z0-9_-]{1,80}$/i.test(value));
  }
  if (method !== 'GET') return false;
  if (url.pathname === '/reviews/review-settings/connection-status') return !url.search;
  if (url.pathname === '/task-management/common/task-types') {
    return url.search === '?onlyAccessible=true';
  }
  if (url.pathname === '/task-management/task/list-view') {
    const query = url.searchParams;
    return query.size === 3 && query.get('page') === '1' && query.get('pageSize') === '10' &&
      query.has('fe') && query.get('fe').length <= 512;
  }
  if (/^\/identity\/users\/[a-zA-Z0-9-]+\/dealerships-v2$/.test(url.pathname)) {
    return [...url.searchParams].every(([k,v]) => ['page','pageSize'].includes(k) && /^(?:\d{1,6}|1000000000)$/.test(v));
  }
  if (url.pathname === '/core/common/state' && url.searchParams.size === 1 &&
      url.searchParams.get('fe') === '((CountryCode Eq `AU`))') return true;
  const filters = {
    '/core/common/state': ['fe'], '/core/common/grouping': ['fe'],
    '/lms/common/score': ['fe'], '/lms/common/type': ['fe'], '/lms/common/products': ['fe'],
    '/vehicle/common/vehicle-makes': ['fe'], '/lms/common/general': ['fe', 'Brand'],
    '/core/user-preset': ['type'],
  };
  const keys = filters[url.pathname];
  return Boolean(keys && [...url.searchParams].every(([key, value]) =>
    keys.includes(key) && /^[a-z0-9_.-]{0,64}$/i.test(value)));
}
