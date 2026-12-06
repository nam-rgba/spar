import { DataPageLayout } from "@/components/page/DataPageLayout";
import { DataTable } from "@/components/page/Table";
import { TitleAndAction } from "@/components/page/TitleAndAction";
import { useProvider } from "@/hooks/data/useProvider";
import type { Provider, ProviderQuery } from "@/types/provider.dto";
import { Table } from "antd";
import { useRef, useState } from "react";
import { ProviderModal, type ProviderModalActions } from "./ProviderModal";

const { Column } = Table;

export const ProviderPage = () => {
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const modalRef = useRef<ProviderModalActions>(null);
  const hook = useProvider({ page: 1, limit: 10 });
  const { data: providers, refetch } = hook;

  return (
    <div className="page-container">
      <TitleAndAction
        title="Nhà cung cấp"
        subTitle="Trang quản lý nhà cung cấp cho cửa hàng"
        onAddNew={() => modalRef.current?.open()}
      />
      <DataPageLayout<Provider, ProviderQuery> hook={hook}>
        <DataTable<Provider>
          dataSource={providers}
          selected={selectedRowKeys}
          onSelectedChange={setSelectedRowKeys}
        >
          <Column title="Tên nhà cung cấp" dataIndex="name" key="name" />
          <Column title="Người liên hệ" dataIndex="contactName" key="contactName" />
          <Column title="Số điện thoại" dataIndex="phone" key="phone" />
          <Column title="Email" dataIndex="email" key="email" />
          <Column title="Địa chỉ" dataIndex="address" key="address" />
          <Column title="" key="action" width={80} />
        </DataTable>
      </DataPageLayout>
      <ProviderModal ref={modalRef} refresh={refetch} />
    </div>
  );
};
