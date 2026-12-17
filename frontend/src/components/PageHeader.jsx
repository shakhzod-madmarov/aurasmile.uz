import { useId } from "react";
import { BreadcrumbNav } from "./BreadcrumbNav";

/** Top of every inner page: breadcrumb, page title, one short paragraph. */
export const PageHeader = ({ breadcrumbs, title, lead, children }) => {
  const headingId = useId();
  return (
    <section aria-labelledby={headingId} className="border-b border-brand-teal/15 bg-surface-mist py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <BreadcrumbNav items={breadcrumbs} />
        <h1 id={headingId} className="page-title max-w-3xl">
          {title}
        </h1>
        {lead ? <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">{lead}</p> : null}
        {children}
      </div>
    </section>
  );
};
