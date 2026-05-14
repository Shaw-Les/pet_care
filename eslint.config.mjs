// 导入核心规则
import nextVitals from "eslint-config-next/core-web-vitals";

// 导入类型规则
import nextTypescript from "eslint-config-next/typescript";

// 定义检查配置
const eslintConfig = [
  // 使用核心规则
  ...nextVitals,
  // 使用类型规则
  ...nextTypescript,
];

// 导出检查配置
export default eslintConfig;
