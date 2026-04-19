import React from "react";
import { Button, Card, Col, Form, FormInstance, Input, Row } from "antd";
import { requiredValidator } from "../../utils/validators/common.validator";
import { IPackage, Package } from "../../entities/Package";
import {
  intValidator,
  nonNegativeNumberValidator,
  positiveNumberValidator,
} from "../../utils/validators/number.validator";
import { priceValidator } from "../../utils/validators/price.validator";
import { notEmptyArrayValidator } from "../../utils/validators/array.validator";
import { DeleteOutlined, PlusOutlined } from "@ant-design/icons";

interface Props {
  form: FormInstance;
  package?: Package;
  onSave: (packageData: IPackage) => void;
}

const PackageForm: React.FC<Props> = ({ form, package: packageData, onSave }) => {
  return (
    <Form
      form={form}
      name="basic"
      layout="vertical"
      initialValues={packageData}
      onFinish={onSave}
    >
      <Card>
        <Form.Item name="name" label="Назва" rules={[requiredValidator("Назва")]}>
          <Input placeholder="Назва.." />
        </Form.Item>
      </Card>

      <Card>
        <Form.List
          name="options"
          rules={[notEmptyArrayValidator("Пакування повинне містити хоч би 1 опцію")]}
        >
          {(fields, { add, remove }, { errors }) => (
            <>
              {fields.map(({ key, name, ...field }) => (
                <Row key={key} justify="space-between" align="middle">
                  <Col span={11}>
                    <Form.Item
                      {...field}
                      name={[name, "cost"]}
                      fieldKey={[name, "cost"]}
                      label="Ціна"
                      rules={[
                        requiredValidator("Ціна"),
                        positiveNumberValidator("Ціна повинна бути більше 0"),
                        priceValidator("Невалідний формат ціни"),
                      ]}
                    >
                      <Input type="number" addonAfter="$" min={0} placeholder="Ціна.." />
                    </Form.Item>
                  </Col>

                  <Col span={11}>
                    <Form.Item
                      {...field}
                      label="Кількість"
                      name={[name, "count"]}
                      fieldKey={[name, "count"]}
                      rules={[
                        requiredValidator("Категорія"),
                        nonNegativeNumberValidator(
                          "Кількість повинна бути більше або рівна 0",
                        ),
                        intValidator("Кількість повинна бути цілим числом"),
                      ]}
                    >
                      <Input type="number" min={0} placeholder="Кількість.." />
                    </Form.Item>
                  </Col>

                  <Col span={1}>
                    <DeleteOutlined
                      onClick={() => remove(name)}
                      style={{ fontSize: 16 }}
                    />
                  </Col>
                </Row>
              ))}

              <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                Додати опцію
              </Button>

              <Form.ErrorList errors={errors} />
            </>
          )}
        </Form.List>
      </Card>
    </Form>
  );
};

export default PackageForm;
