import { Outlet } from 'react-router';

export const AdminLayout = () => {
  return (
    <div className="bg-blue-500 ">
      {/* Este componente oulet de react router es para renderizar el hijo de la ruta padre dentro de este*/}
      <Outlet />
    </div>
  );
};
