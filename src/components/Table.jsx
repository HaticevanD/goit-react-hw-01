import css from "./Table.module.css";

const Table = ({ type, amount, currency }) => {
  return (
    <tr>
      <td className={css.type}>{type}</td>
      <td className={css.amount}>{amount}</td>
      <td className={css.currency}>{currency}</td>
    </tr>
  );
};

export default Table;
