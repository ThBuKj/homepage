import Block from "components/services/widget/block";
import Container from "components/services/widget/container";
import { useTranslation } from "next-i18next";

import useWidgetAPI from "utils/proxy/use-widget-api";

export default function Component({ service }) {
  const { t } = useTranslation();
  const { widget } = service;

  const { data: healthData, error: healthError } = useWidgetAPI(widget, "health");
  const { data: statusData, error: statusError } = useWidgetAPI(widget, "status");
  const { data: bucketsData, error: bucketsError } = useWidgetAPI(widget, "buckets");

  const error = healthError ?? statusError ?? bucketsError;

  if (error) {
    return <Container service={service} error={error} />;
  }

  if (!healthData || !statusData) {
    return (
      <Container service={service}>
        <Block label="garage.status" />
        <Block label="garage.nodes" />
        <Block label="garage.storage" />
        <Block label="garage.buckets" />
      </Container>
    );
  }

  const diskTotal = statusData.nodes?.reduce((sum, node) => sum + (node.dataPartition?.total ?? 0), 0) ?? 0;
  const diskAvailable = statusData.nodes?.reduce((sum, node) => sum + (node.dataPartition?.available ?? 0), 0) ?? 0;
  const diskUsed = Math.max(0, diskTotal - diskAvailable);

  return (
    <Container service={service}>
      <Block
        label="garage.status"
        value={healthData.status.charAt(0).toUpperCase() + healthData.status.slice(1)}
      />
      <Block label="garage.nodes" value={`${healthData.storageNodesUp}/${healthData.storageNodes}`} />
      <Block label="garage.storage" value={`${t("common.bytes", { value: diskUsed })} / ${t("common.bytes", { value: diskTotal })}`} />
      <Block
        label="garage.buckets"
        value={t("common.number", { value: Array.isArray(bucketsData) ? bucketsData.length : 0 })}
      />
    </Container>
  );
}
