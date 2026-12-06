import { Button } from "antd";

interface TitleAndActionProps {
  title: string;
  subTitle: string;
  onAddNew?: () => void;
  onImport?: () => void;
  onCancel?: () => void;
  onSave?: () => void;
  onSaveDraft?: () => void;
  loading?: boolean;
}

export const TitleAndAction = (props: TitleAndActionProps) => {
  const { title, subTitle, onAddNew, onImport, onCancel, onSave, onSaveDraft } =
    props;
  return (
    <div className="w-full h-19 flex justify-between pb-7">
      {/* left side: title and subTitle */}
      <div className="flex flex-col w-1/2 justify-start">
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="">{subTitle}</p>
      </div>

      {/* right side: actions */}
      <div className="flex gap-4">
        {onImport && (
          <Button className="btn--secondary" loading={props.loading}>
            Nhập excel
          </Button>
        )}
        {onAddNew && (
          <Button
            className="btn--primary"
            onClick={onAddNew}
            loading={props.loading}
          >
            Thêm mới
          </Button>
        )}
        {onCancel && (
          <Button
            className="btn--secondary"
            onClick={onCancel}
            loading={props.loading}
          >
            Hủy
          </Button>
        )}

        {onSaveDraft && (
          <Button
            className="btn--secondary"
            onClick={onSaveDraft}
            loading={props.loading}
          >
            Lưu nháp
          </Button>
        )}
        {onSave && (
          <Button
            className="btn--primary-no-animation"
            onClick={onSave}
            loading={props.loading}
          >
            Lưu
          </Button>
        )}
      </div>
    </div>
  );
};
